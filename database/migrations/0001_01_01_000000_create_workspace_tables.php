<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * The tables of database/schema.sql (Way 1: document API). Keep both in step.
 * Laravel's own cache and jobs tables are in the two migrations after this one.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('name', 120);
            $table->string('email', 190)->unique();
            $table->string('password')->nullable();               // NULL until the invite is accepted
            $table->enum('role', ['owner', 'manager'])->default('manager');
            $table->string('member_id', 64)->nullable()->unique(); // ws/meta.team.members[].id (managers)
            $table->boolean('active')->default(true);
            $table->text('two_factor_secret')->nullable();
            $table->string('remember_token', 100)->nullable();
            $table->timestamp('last_login_at')->nullable();
            $table->timestamps();
        });

        Schema::create('sessions', function (Blueprint $table) {
            $table->string('id')->primary();
            $table->unsignedBigInteger('user_id')->nullable()->index();
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();
            $table->longText('payload');
            $table->integer('last_activity')->index();
        });

        Schema::create('password_reset_tokens', function (Blueprint $table) {
            $table->string('email', 190)->primary();
            $table->string('token');
            $table->timestamp('created_at')->nullable();
        });

        // One row per app document (ws/meta, wst/main, wsp/{id}, wsg/y2026 …)
        Schema::create('documents', function (Blueprint $table) {
            $table->collation = 'utf8mb4_bin';
            $table->string('path', 80)->primary();
            $table->string('collection', 8)->index();
            $table->longText('data')->nullable();                  // JSON text; NULL = deleted (row kept for pollers)
            $table->unsignedBigInteger('version')->default(1);
            $table->unsignedInteger('bytes')->default(0);
            $table->unsignedBigInteger('updated_by')->nullable();
            $table->timestamps();
            $table->foreign('updated_by')->references('id')->on('users')->nullOnDelete();
        });

        // Every write, with the previous JSON (kept 30 days) to recover a bad save
        Schema::create('document_audit', function (Blueprint $table) {
            $table->collation = 'utf8mb4_bin';
            $table->id();
            $table->string('path', 80);
            $table->unsignedBigInteger('version');
            $table->enum('action', ['put', 'delete', 'import', 'merge']);
            $table->unsignedBigInteger('user_id')->nullable();
            $table->unsignedInteger('bytes')->default(0);
            $table->longText('previous')->nullable();
            $table->string('ip_address', 45)->nullable();
            $table->timestamp('created_at')->useCurrent();
            $table->index(['path', 'created_at']);
            $table->index('created_at');
        });

        // Uploaded files. File on disk: storage/app/assets/{aa}/{id}
        Schema::create('assets', function (Blueprint $table) {
            // utf8mb4_bin: ids are case-sensitive ("AbC" is not "abc"); schema.sql's table default would ignore case.
            $table->string('id', 64)->collation('utf8mb4_bin')->primary();
            $table->string('mime', 120);
            $table->unsignedBigInteger('bytes');
            $table->string('name')->nullable();
            $table->char('sha256', 64)->nullable();
            $table->unsignedBigInteger('uploaded_by')->nullable();
            $table->timestamp('created_at')->nullable();
            $table->timestamp('deleted_at')->nullable();           // soft delete, purge after 30 days
            $table->foreign('uploaded_by')->references('id')->on('users')->nullOnDelete();
        });

        // Cache of portals (source of truth = ws/meta.portals).
        // 'sheet' added: the app (v113) makes Drawing sheet portals; schema.sql's enum missed it.
        Schema::create('portals', function (Blueprint $table) {
            $table->char('token', 24)->collation('utf8mb4_bin')->primary();   // case-sensitive, like the ids
            $table->string('portal_id', 64);
            $table->enum('kind', ['project', 'board', 'lib', 'bp', 'sheet']);
            $table->string('ref', 64);
            $table->boolean('on_flag')->default(true);
            $table->longText('asset_ids')->nullable();
            $table->timestamp('updated_at')->nullable();
        });

        // Cache of manager access (source of truth = ws/meta.team.members[].fin)
        Schema::create('manager_finance_access', function (Blueprint $table) {
            $table->unsignedBigInteger('user_id');
            $table->boolean('all_spaces')->default(false);
            $table->string('space_id', 64)->default('');
            $table->primary(['user_id', 'space_id']);
            $table->foreign('user_id')->references('id')->on('users')->cascadeOnDelete();
        });

        // What was e-mailed (no double reminders)
        Schema::create('notification_log', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('user_id');
            $table->string('kind', 40);
            $table->date('for_date');
            $table->unsignedInteger('item_count')->default(0);
            $table->timestamp('sent_at')->useCurrent();
            $table->unique(['user_id', 'kind', 'for_date']);
            $table->foreign('user_id')->references('id')->on('users')->cascadeOnDelete();
        });

        // OPTIONAL flat copy of Finances for reports. Rebuilt from wsg/* — never written by the app.
        Schema::create('finance_entries', function (Blueprint $table) {
            $table->string('id', 64)->primary();
            $table->smallInteger('year');
            $table->enum('kind', ['in', 'out']);
            $table->decimal('amount', 14, 2);
            $table->char('currency', 3)->default('MAD');
            $table->decimal('rate', 10, 4)->nullable();
            $table->decimal('amount_dh', 14, 2);
            $table->date('entry_date');
            $table->string('space_id', 64);
            $table->string('project_id', 64)->nullable();
            $table->string('label')->nullable();
            $table->string('added_by', 64)->nullable();
            $table->index(['space_id', 'entry_date']);
            $table->index('entry_date');
        });
    }

    public function down(): void
    {
        foreach (['finance_entries', 'notification_log', 'manager_finance_access', 'portals', 'assets',
                  'document_audit', 'documents', 'password_reset_tokens', 'sessions', 'users'] as $t) {
            Schema::dropIfExists($t);
        }
    }
};
