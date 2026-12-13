<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

/**
 * App v128: a team user is a Manager or a Partner (ws/meta.team.members[].role, docs/04).
 * TeamSync copies the role into users.role.
 */
return new class extends Migration
{
    public function up(): void
    {
        DB::statement("ALTER TABLE users MODIFY role ENUM('owner','manager','partner') NOT NULL DEFAULT 'manager'");
    }

    public function down(): void
    {
        DB::table('users')->where('role', 'partner')->update(['role' => 'manager']);
        DB::statement("ALTER TABLE users MODIFY role ENUM('owner','manager') NOT NULL DEFAULT 'manager'");
    }
};
