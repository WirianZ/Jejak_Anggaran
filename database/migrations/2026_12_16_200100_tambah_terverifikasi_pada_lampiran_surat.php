<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('lampiran_surat') || Schema::hasColumn('lampiran_surat', 'terverifikasi')) {
            return;
        }

        Schema::table('lampiran_surat', function (Blueprint $table) {
            $table->boolean('terverifikasi')->default(false);
        });
    }

    public function down(): void
    {
        if (! Schema::hasTable('lampiran_surat') || ! Schema::hasColumn('lampiran_surat', 'terverifikasi')) {
            return;
        }

        Schema::table('lampiran_surat', function (Blueprint $table) {
            $table->dropColumn('terverifikasi');
        });
    }
};
