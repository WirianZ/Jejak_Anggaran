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
        1 => 'surat.nikah', // Surat Pengantar Nikah
        2 => 'surat.domisili', // Surat Keterangan Domisili
        3 => 'surat.usaha', // Surat Keterangan Usaha
        4 => 'surat.sktm', // Surat Keterangan Tidak Mampu (SKTM)
        5 => 'surat.kelahiran', // Surat Keterangan Kelahiran
        6 => 'surat.skck', // Surat Pengantar SKCK
    ];

    public static function ada(int $idSurat): bool
    {
        return isset(self::VIEW[$idSurat]) || view()->exists('surat.umum');
    }

    public static function view(int $idSurat): ?string
    {
        return self::VIEW[$idSurat] ?? (view()->exists('surat.umum') ? 'surat.umum' : null);
    }
}
