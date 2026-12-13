<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rules\Password;

/**
 * Creates (or updates) the owner account. Karim types his own password; it is never shown or saved anywhere
 * else than as a hash in the users table.
 *
 *   php artisan workspace:owner
 *   php artisan workspace:owner --email=karim@example.com --name=Karim
 */
class WorkspaceOwner extends Command
{
    protected $signature = 'workspace:owner {--email= : Owner e-mail (the login)} {--name=Karim : Name shown in the app}';

    protected $description = "Create or update the owner account (Karim types the password)";

    public function handle(): int
    {
        $email = trim((string) ($this->option('email') ?: $this->ask('Owner e-mail')));
        $name = trim((string) $this->option('name')) ?: 'Karim';

        if (Validator::make(['email' => $email], ['email' => 'required|email|max:190'])->fails()) {
            $this->error('That is not a valid e-mail.');

            return self::FAILURE;
        }

        $existing = User::where('email', $email)->first();
        if ($existing && ! $existing->isOwner()) {
            $this->error('This e-mail belongs to a manager account. Use another e-mail.');

            return self::FAILURE;
        }
        $other = User::where('role', 'owner')->where('email', '!=', $email)->first();
        if ($other) {
            $this->error("There is already an owner ({$other->email}). Run the command with that e-mail to change its password.");

            return self::FAILURE;
        }

        $password = (string) $this->secret('Password (at least 12 characters; nothing shows while you type)');
        $again = (string) $this->secret('Same password again');
        if ($password !== $again) {
            $this->error('The two passwords are not the same. Nothing changed.');

            return self::FAILURE;
        }
        $check = Validator::make(['password' => $password], ['password' => ['required', Password::min(12)]]);
        if ($check->fails()) {
            $this->error($check->errors()->first('password'));

            return self::FAILURE;
        }

        $user = $existing ?? new User;
        $user->forceFill([
            'name' => $name, 'email' => $email, 'password' => $password, 'role' => 'owner', 'active' => true,
        ])->save();

        $this->info(($existing ? 'Owner updated: ' : 'Owner created: ')."{$user->name} <{$user->email}> (id {$user->id})");

        return self::SUCCESS;
    }
}
