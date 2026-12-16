<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('wilayah')) {
            return;
        }

        Schema::table('wilayah', function (Blueprint $table) {
            if (! Schema::hasColumn('wilayah', 'alamat')) {
                $table->string('alamat', 255)->nullable();
            }
            if (! Schema::hasColumn('wilayah', 'deskripsi')) {
                $table->text('deskripsi')->nullable();
            }
            if (! Schema::hasColumn('wilayah', 'nik_kepala_dusun')) {
                $table->string('nik_kepala_dusun', 20)->nullable();
            }
            if (! Schema::hasColumn('wilayah', 'ketua_rw')) {
                $table->string('ketua_rw', 100)->nullable();
            }
            if (! Schema::hasColumn('wilayah', 'ketua_rt')) {
                $table->string('ketua_rt', 100)->nullable();
            }
        });
    }

    public function down(): void
    {
        if (! Schema::hasTable('wilayah')) {
            return;
        }

        $kolom = array_values(array_filter(
            ['alamat', 'deskripsi', 'nik_kepala_dusun', 'ketua_rw', 'ketua_rt'],
            fn (string $k) => Schema::hasColumn('wilayah', $k),
        ));

        if ($kolom !== []) {
            Schema::table('wilayah', function (Blueprint $table) use ($kolom) {
                $table->dropColumn($kolom);
            });
        }
    }
};
