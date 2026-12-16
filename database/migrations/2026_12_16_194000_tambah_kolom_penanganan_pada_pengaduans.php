<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('pengaduans')) {
            return;
        }

        Schema::table('pengaduans', function (Blueprint $table) {
            if (! Schema::hasColumn('pengaduans', 'diarsipkan')) {
                $table->boolean('diarsipkan')->default(false)->after('status');
            }
            if (! Schema::hasColumn('pengaduans', 'ditangani_oleh')) {
                $table->string('ditangani_oleh', 120)->nullable()->after('diarsipkan');
            }
            if (! Schema::hasColumn('pengaduans', 'komunikasi')) {
                $table->json('komunikasi')->nullable()->after('tanggapan');
            }
            if (! Schema::hasColumn('pengaduans', 'riwayat')) {
                $table->json('riwayat')->nullable()->after('komunikasi');
            }
            if (! Schema::hasColumn('pengaduans', 'penolakan')) {
                $table->json('penolakan')->nullable()->after('riwayat');
            }
        });
    }

    public function down(): void
    {
        if (! Schema::hasTable('pengaduans')) {
            return;
        }

        $kolom = array_values(array_filter(
            ['diarsipkan', 'ditangani_oleh', 'komunikasi', 'riwayat', 'penolakan'],
            fn (string $k) => Schema::hasColumn('pengaduans', $k),
        ));

        if ($kolom !== []) {
            Schema::table('pengaduans', function (Blueprint $table) use ($kolom) {
                $table->dropColumn($kolom);
            });
        }
    }
};
