<?php

namespace App\Support;

/**
 * Peta jenis surat (surat.id_surat) -> view Blade template PDF-nya.
 * Jenis yang belum terdaftar di sini belum bisa dibuatkan suratnya (tombol "Buat surat" nonaktif).
 * Menambah jenis baru: buat resources/views/surat/<nama>.blade.php lalu daftarkan di bawah.
 */
class TemplateSurat
{
    private const VIEW = [
        2 => 'surat.domisili', // Surat Keterangan Domisili
    ];

    public static function ada(int $idSurat): bool
    {
        return isset(self::VIEW[$idSurat]);
    }

    public static function view(int $idSurat): ?string
    {
        return self::VIEW[$idSurat] ?? null;
    }
}
