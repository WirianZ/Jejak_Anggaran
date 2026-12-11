<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // 1 = tampil di landing page, 0 = disembunyikan (hanya terlihat di dashboard).
        Schema::table('faq', function (Blueprint $t) {
            $t->boolean('tampil')->default(true)->after('jawaban');
        });
    }

    public function down(): void
    {
        Schema::table('faq', function (Blueprint $t) {
            $t->dropColumn('tampil');
        });
    }
};
