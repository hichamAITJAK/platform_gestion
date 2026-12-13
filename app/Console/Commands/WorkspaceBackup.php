<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Symfony\Component\Process\Process;

/**
 * Nightly backup (docs/06 §5), run at 03:00 by workspace:housekeeping, or by hand:  php artisan workspace:backup
 * Makes two files in storage/backups (never reachable from the web), and deletes the ones older than 14 days:
 *   backup-YYYY-MM-DD-HHMMSS-database.sql.gz   the whole database (mysqldump)
 *   backup-YYYY-MM-DD-HHMMSS-files.tar.gz      storage/app/assets (the uploaded files)
 * Restore (on a test database first):
 *   gunzip < backup-…-database.sql.gz | mysql -u USER -p DATABASE
 *   tar -xzf backup-…-files.tar.gz -C storage/app
 */
class WorkspaceBackup extends Command
{
    protected $signature = 'workspace:backup';

    protected $description = 'Back up the database and the uploaded files to storage/backups (kept 14 days)';

    public function handle(): int
    {
        $cfg = config('workspace.backup');
        $dir = $cfg['dir'];
        if (! is_dir($dir) && ! mkdir($dir, 0700, true)) {
            $this->error("Cannot create $dir");

            return self::FAILURE;
        }
        $stamp = 'backup-'.now(config('workspace.timezone'))->format('Y-m-d-His');
        $ok = $this->database("$dir/$stamp-database.sql.gz", $cfg['mysqldump']) && $this->files("$dir/$stamp-files.tar.gz", $cfg['tar']);
        if ($ok) {
            $this->prune($dir, (int) $cfg['keep_days']);
        }

        return $ok ? self::SUCCESS : self::FAILURE;
    }

    /** mysqldump → gzip, streamed (no big file in memory). The password goes in a private temporary file, never on the command line. */
    private function database(string $out, string $mysqldump): bool
    {
        $db = config('database.connections.'.config('database.default'));
        $cnf = tempnam(sys_get_temp_dir(), 'wsdump');
        chmod($cnf, 0600);
        $q = fn ($v) => '"'.str_replace(['\\', '"'], ['\\\\', '\\"'], (string) $v).'"';
        file_put_contents($cnf, "[client]\nuser=".$q($db['username'])."\npassword=".$q($db['password'] ?? '')."\nhost=".$q($db['host'])."\nport=".(int) $db['port']."\n");
        $gz = gzopen($out.'.part', 'wb6');
        $err = '';
        try {
            $p = new Process([$mysqldump, '--defaults-extra-file='.$cnf, '--single-transaction', '--quick', '--no-tablespaces',
                '--default-character-set=utf8mb4', '--hex-blob', $db['database']]);
            $p->setTimeout(3600);
            $tail = '';
            $p->run(function ($type, $buf) use ($gz, &$err, &$tail) {
                if ($type === Process::OUT) {
                    gzwrite($gz, $buf);
                    $tail = substr($tail.$buf, -200);
                } else {
                    $err .= $buf;
                }
            });
        } catch (\Throwable $e) {
            $err .= $e->getMessage();
        } finally {
            gzclose($gz);
            @unlink($cnf);
        }
        // A finished dump ends with "-- Dump completed": anything else is a broken file.
        if (! isset($p) || ! $p->isSuccessful() || ! str_contains($tail ?? '', '-- Dump completed')) {
            @unlink($out.'.part');
            $this->error('Database backup failed: '.trim($err ?: 'mysqldump did not finish'));
            report(new \RuntimeException('workspace:backup database failed: '.trim($err)));

            return false;
        }
        rename($out.'.part', $out);
        $this->line('Database: '.basename($out).' ('.$this->size($out).')');

        return true;
    }

    /** tar.gz of storage/app/assets. */
    private function files(string $out, string $tar): bool
    {
        $base = storage_path('app');
        if (! is_dir("$base/assets")) {
            mkdir("$base/assets", 0700, true);
        }
        // Relative paths only: GNU tar reads "C:\…" as a network address on Windows.
        $p = new Process([$tar, '-czf', basename($out).'.part', '-C', $base, 'assets'], dirname($out));
        $p->setTimeout(3600);
        $p->run();
        if (! $p->isSuccessful()) {
            @unlink($out.'.part');
            $this->error('Files backup failed: '.trim($p->getErrorOutput()));
            report(new \RuntimeException('workspace:backup files failed: '.trim($p->getErrorOutput())));

            return false;
        }
        rename($out.'.part', $out);
        $this->line('Files: '.basename($out).' ('.$this->size($out).')');

        return true;
    }

    private function prune(string $dir, int $days): void
    {
        $n = 0;
        foreach (glob("$dir/backup-*") ?: [] as $f) {
            if (is_file($f) && filemtime($f) < now()->subDays($days)->getTimestamp()) {
                $n += (int) unlink($f);
            }
        }
        $this->line("Old backups deleted (over $days days): $n");
    }

    private function size(string $f): string
    {
        $b = filesize($f);

        return $b >= 1048576 ? round($b / 1048576, 1).' MB' : round($b / 1024, 1).' KB';
    }
}
