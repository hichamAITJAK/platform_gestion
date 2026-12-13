<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * The content of each saved version of a Finances year document (wsg/y{YYYY}), kept 30 days:
 * the "base" of the 3-way merge when several people save the same year (docs/04 "Several people writing").
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('document_versions', function (Blueprint $table) {
            $table->string('path', 80)->collation('utf8mb4_bin');
            $table->unsignedBigInteger('version');
            $table->longText('data')->nullable();
            $table->timestamp('created_at')->useCurrent();
            $table->primary(['path', 'version']);
            $table->index('created_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('document_versions');
    }
};
