<?php

namespace App\Console\Commands;

use App\Mail\WeeklyReviewNudge;
use App\Services\Reminders;
use Illuminate\Console\Command;

/** Sunday 18:00 (routes/console.php): "Your weekly review is waiting" if this week has no notes (docs/05 §2). */
class WorkspaceWeekly extends Command
{
    protected $signature = 'workspace:weekly {--dry-run : Check only, send nothing} {--date= : Pretend today is this date (YYYY-MM-DD), for checks}';

    protected $description = 'Remind Karim of the weekly review when this week has no notes';

    public function handle(Reminders $reminders): int
    {
        $today = $this->option('date') ?: Reminders::today();
        $monday = $reminders->reviewMissing($today);
        if ($monday === null) {
            $this->line('This week\'s review has notes: no e-mail.');

            return self::SUCCESS;
        }
        $this->line("The review of the week of $monday has no notes.");
        if ($this->option('dry-run')) {
            $this->line('Dry run: nothing sent.');

            return self::SUCCESS;
        }

        return WorkspaceMorning::sendOnce($this, 'weekly', $today, 1, new WeeklyReviewNudge);
    }
}
