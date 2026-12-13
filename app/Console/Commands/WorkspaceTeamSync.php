<?php

namespace App\Console\Commands;

use App\Services\TeamSync;
use Illuminate\Console\Command;

/**
 * Team page → manager accounts (TeamSync). It also runs by itself every time Karim saves ws/meta.
 *
 *   php artisan workspace:team-sync            create / update / switch off accounts, no e-mails to old ones
 *   php artisan workspace:team-sync --invite   also e-mail a "set your password" link to every team
 *                                              leader who has not set a password yet (a new link replaces the old)
 */
class WorkspaceTeamSync extends Command
{
    protected $signature = 'workspace:team-sync {--invite : E-mail the invite to every team leader without a password yet}';

    protected $description = 'Bring the team leaders\' accounts in line with the Team page';

    public function handle(TeamSync $sync): int
    {
        self::report($this, $sync->run(false, (bool) $this->option('invite')), (bool) $this->option('invite'));

        return self::SUCCESS;
    }

    public static function report(Command $cmd, array $r, bool $invite): void
    {
        $cmd->info('Team leaders (from the Team page):');
        $cmd->table(['', 'Count', 'Who'], [
            ['New accounts', count($r['created']), implode(', ', $r['created'])],
            ['Changed', count($r['updated']), implode(', ', $r['updated'])],
            ['Switched off (not on the Team page any more)', count($r['disabled']), implode(', ', $r['disabled'])],
            ['Invite e-mails sent', count($r['invited']), implode(', ', $r['invited'])],
        ]);
        foreach ($r['skipped'] as $s) {
            $cmd->warn('Skipped: '.$s);
        }
        if (! $invite) {
            $cmd->line('No invite e-mails were sent. When you are ready: php artisan workspace:team-sync --invite');
        }
    }
}
