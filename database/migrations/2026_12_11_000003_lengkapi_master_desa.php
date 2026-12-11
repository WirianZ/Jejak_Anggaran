<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Kolom yang dibutuhkan halaman Profil Desa tapi belum ada di master_desa.
        Schema::table('master_desa', function (Blueprint $t) {
            $t->string('kode_desa', 30)->nullable()->after('nama_desa');
            $t->string('provinsi', 100)->nullable()->after('kabupaten');
            $t->string('website', 150)->nullable()->after('email');
            $t->string('kepala_nama', 100)->nullable();
            $t->string('kepala_nik', 16)->nullable();
            $t->string('jabatan_kepala', 100)->nullable();
            $t->string('masa_jabatan', 50)->nullable();
            $t->string('sekretaris', 100)->nullable();
            $t->text('sejarah')->nullable();
            $t->text('visi_misi')->nullable();
            $t->text('deskripsi')->nullable();
            $t->string('batas_utara', 100)->nullable();
            $t->string('batas_timur', 100)->nullable();
            $t->string('batas_selatan', 100)->nullable();
            $t->string('batas_barat', 100)->nullable();
        });

        // Perangkat desa selain kepala desa dan sekretaris (daftar, jumlahnya bebas).
        Schema::create('perangkat_desa', function (Blueprint $t) {
            $t->increments('id_perangkat');
            $t->integer('id_desa'); // tipe sama dengan master_desa.id_desa (int(11))
            $t->string('nama', 100);
            $t->string('jabatan', 100)->nullable();
            $t->unsignedSmallInteger('urutan')->default(0);

            $t->foreign('id_desa')->references('id_desa')->on('master_desa')->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('perangkat_desa');
        Schema::table('master_desa', function (Blueprint $t) {
            $t->dropColumn([
                'kode_desa', 'provinsi', 'website', 'kepala_nama', 'kepala_nik', 'jabatan_kepala', 'masa_jabatan',
                'sekretaris', 'sejarah', 'visi_misi', 'deskripsi', 'batas_utara', 'batas_timur', 'batas_selatan', 'batas_barat',
            ]);
        });
    }
};
