<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Finance sharing per team member (app v124, docs/04): true = can add entries, false = partner (view only).
 * Existing rows were all "can add entries", so the default is true.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('manager_finance_access', function (Blueprint $table) {
            $table->boolean('can_edit')->default(true)->after('space_id');
        });
    }

    public function down(): void
    {
        Schema::table('manager_finance_access', function (Blueprint $table) {
            $table->dropColumn('can_edit');
        });
    }
};
