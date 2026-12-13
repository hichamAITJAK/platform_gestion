<?php

namespace App\Console\Commands;

use App\Mail\MorningReminders;
use App\Models\User;
use App\Services\Reminders;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;

/**
 * 08:00 every day (routes/console.php): the morning reminders e-mail to Karim (docs/05 §1).
 * Sent only when the list is not empty, and at most once a day (notification_log).
 *   php artisan workspace:morning --dry-run    show today's list, send nothing
 */
class WorkspaceMorning extends Command
{
    protected $signature = 'workspace:morning {--dry-run : Show the list, send nothing} {--date= : Pretend today is this date (YYYY-MM-DD), for checks}';

    protected $description = "E-mail Karim today's reminders (pay days, renewals, target dates, test periods, late to-dos)";

    public function handle(Reminders $reminders): int
    {
        $today = $this->option('date') ?: Reminders::today();
        $items = $reminders->morning($today);
        $this->line("Today ($today): ".count($items).' thing(s)');
        foreach ($items as $it) {
            $this->line('  - '.$it['text']);
        }
        if ($this->option('dry-run') || ! $items) {
            $this->line($items ? 'Dry run: nothing sent.' : 'Nothing due: no e-mail.');

            return self::SUCCESS;
        }

        return self::sendOnce($this, 'morning', $today, count($items), new MorningReminders($items));
    }

    /** Send to Karim once per kind and day: the notification_log row is taken first, so a second run sends nothing. */
    public static function sendOnce(Command $cmd, string $kind, string $day, int $count, \Illuminate\Mail\Mailable $mail): int
    {
        $owner = User::where('role', 'owner')->where('active', true)->orderBy('id')->first();
        if (! $owner) {
            $cmd->error('No owner account.');

            return self::FAILURE;
        }
        $taken = DB::table('notification_log')->insertOrIgnore([
            'user_id' => $owner->id, 'kind' => $kind, 'for_date' => $day, 'item_count' => $count, 'sent_at' => now(),
        ]);
        if (! $taken) {
            $cmd->line('Already sent today: nothing to do.');

            return self::SUCCESS;
        }
        try {
            Mail::to($owner->email)->send($mail);
        } catch (\Throwable $e) {
            DB::table('notification_log')->where(['user_id' => $owner->id, 'kind' => $kind, 'for_date' => $day])->delete();
            report($e);
            $cmd->error('The e-mail could not be sent: '.$e->getMessage());

            return self::FAILURE;
        }
        $cmd->info('Sent to '.$owner->email.'.');

        return self::SUCCESS;
    }
}
