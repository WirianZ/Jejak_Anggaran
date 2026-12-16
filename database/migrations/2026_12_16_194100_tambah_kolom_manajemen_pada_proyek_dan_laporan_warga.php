<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('proyek')) {
            Schema::table('proyek', function (Blueprint $table) {
                if (! Schema::hasColumn('proyek', 'foto')) {
                    $table->string('foto')->nullable();
                }
                if (! Schema::hasColumn('proyek', 'dokumentasi')) {
                    $table->json('dokumentasi')->nullable();
                }
                if (! Schema::hasColumn('proyek', 'dokumen')) {
                    $table->json('dokumen')->nullable();
                }
                if (! Schema::hasColumn('proyek', 'rincian')) {
                    $table->json('rincian')->nullable();
                }
                if (! Schema::hasColumn('proyek', 'riwayat')) {
                    $table->json('riwayat')->nullable();
                }
            });
        }

        if (Schema::hasTable('laporan_warga') && ! Schema::hasColumn('laporan_warga', 'tanggapan')) {
            Schema::table('laporan_warga', function (Blueprint $table) {
                $table->json('tanggapan')->nullable();
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('proyek')) {
            $kolom = array_values(array_filter(
                ['foto', 'dokumentasi', 'dokumen', 'rincian', 'riwayat'],
                fn (string $k) => Schema::hasColumn('proyek', $k),
            ));

            if ($kolom !== []) {
                Schema::table('proyek', function (Blueprint $table) use ($kolom) {
                    $table->dropColumn($kolom);
                });
            }
        }

        if (Schema::hasTable('laporan_warga') && Schema::hasColumn('laporan_warga', 'tanggapan')) {
            Schema::table('laporan_warga', function (Blueprint $table) {
                $table->dropColumn('tanggapan');
            });
        }
    }
};
