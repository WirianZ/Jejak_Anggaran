<?php

/*
 * Identitas desa untuk kop dan penandatangan surat.
 * Isi nilainya di file .env (contoh ada di bagian bawah komentar ini), lalu jalankan:
 *   php artisan config:clear
 *
 *   DESA_NAMA="Sukamaju"
 *   DESA_KECAMATAN="Ngoro"
 *   DESA_KABUPATEN="Jombang"
 *   DESA_ALAMAT="Jl. Raya Sukamaju No. 1, Kode Pos 61473"
 *   DESA_KEPALA_DESA="Nama Kepala Desa"
 *   DESA_JABATAN_TTD="Kepala Desa"
 *   DESA_KODE_SURAT="DS"
 *
 * Logo (opsional): simpan sebagai public/images/logo-desa.png, otomatis dipasang di kop.
 */

return [
    'nama' => env('DESA_NAMA', 'NAMA DESA'),
    'kecamatan' => env('DESA_KECAMATAN', 'NAMA KECAMATAN'),
    'kabupaten' => env('DESA_KABUPATEN', 'NAMA KABUPATEN'),
    'alamat_kantor' => env('DESA_ALAMAT', 'Alamat kantor desa'),
    'kepala_desa' => env('DESA_KEPALA_DESA', 'NAMA KEPALA DESA'),
    'jabatan_penandatangan' => env('DESA_JABATAN_TTD', 'Kepala Desa'),
    'kode_surat' => env('DESA_KODE_SURAT', 'DS'),
];
