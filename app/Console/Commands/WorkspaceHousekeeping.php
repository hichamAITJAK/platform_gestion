<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

/**
 * 03:00 every night (routes/console.php), docs/05 §4:
 *  - old versions in document_audit and document_versions (Finances merge base) are kept 30 days, then deleted;
 *  - expired links (invites after 7 days, password links too) are removed.
 *  - first, the nightly backup (workspace:backup: database + files, kept 14 days).
 */
class WorkspaceHousekeeping extends Command
{
    protected $signature = 'workspace:housekeeping';

    protected $description = 'Nightly: backup, then clean-up of old document versions (30 days) and expired links';

    public function handle(): int
    {
        $backup = $this->call('workspace:backup');
        $n = DB::table('document_audit')->where('created_at', '<', now()->subDays(30))->delete();
        $n += DB::table('document_versions')->where('created_at', '<', now()->subDays(30))->delete();
        $this->line("Old document versions deleted: $n");
        // Invite links (7 days) and password links (60 minutes) share one table, so clear with the 7-day rule:
        // the 60-minute rule would also delete invites that are still waiting. An old password link is refused anyway.
        $this->call('auth:clear-resets', ['name' => 'invites']);

        return $backup === self::SUCCESS ? self::SUCCESS : self::FAILURE;   // a failed backup shows in the log
    }
}
