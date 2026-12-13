<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/** Portals of a Notebook page (app v116): the portals cache accepts the kind "note". */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('portals', function (Blueprint $table) {
            $table->enum('kind', ['project', 'board', 'lib', 'bp', 'sheet', 'note'])->change();
        });
    }

    public function down(): void
    {
        Schema::table('portals', function (Blueprint $table) {
            $table->enum('kind', ['project', 'board', 'lib', 'bp', 'sheet'])->change();
        });
    }
};
