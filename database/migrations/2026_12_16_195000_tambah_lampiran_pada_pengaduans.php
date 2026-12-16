<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('pengaduans') || Schema::hasColumn('pengaduans', 'lampiran')) {
            return;
        }

        Schema::table('pengaduans', function (Blueprint $table) {
            $table->json('lampiran')->nullable();
        });
    }

    public function down(): void
    {
        if (! Schema::hasTable('pengaduans') || ! Schema::hasColumn('pengaduans', 'lampiran')) {
            return;
        }

        Schema::table('pengaduans', function (Blueprint $table) {
            $table->dropColumn('lampiran');
        });
    }
};
