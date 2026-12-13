<?php

use Illuminate\Support\Facades\Schedule;

/*
| The daily jobs (docs/05). On o2switch one cron line runs `php artisan schedule:run` every minute (docs/06).
| Times are Karim's local time. What each job printed goes to storage/logs/schedule.log.
*/
$tz = config('workspace.timezone');
$log = storage_path('logs/schedule.log');

Schedule::command('workspace:morning')->dailyAt('08:00')->timezone($tz)->withoutOverlapping()->appendOutputTo($log);      // morning reminders
Schedule::command('workspace:weekly')->weeklyOn(0, '18:00')->timezone($tz)->withoutOverlapping()->appendOutputTo($log);   // Sunday: weekly review nudge
Schedule::command('workspace:housekeeping')->dailyAt('03:00')->timezone($tz)->withoutOverlapping()->appendOutputTo($log); // backup, then clean-up
