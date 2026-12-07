<?php

namespace App\Support;

use Illuminate\Support\Carbon;

/**
 * Daftar isian khusus tiap jenis surat (isi kolom JSON `pengajuan_surat.data`).
 * Kunci luar = surat.id_surat. Nanti dipakai juga untuk form warga dan template surat,
 * jadi menambah atau mengubah isian cukup di sini.
 */
class FieldSurat
{
    public const LABEL = [
        1 => [ // Surat Pengantar Nikah
            'nama_calon' => 'Nama calon pasangan',
            'tempat_lahir_calon' => 'Tempat lahir calon',
            'tanggal_lahir_calon' => 'Tanggal lahir calon',
            'alamat_calon' => 'Alamat calon',
            'nama_ayah' => 'Nama ayah',
            'nama_ibu' => 'Nama ibu',
            'status_pemohon' => 'Status pemohon',
        ],
        2 => [ // Surat Keterangan Domisili
            'alamat_tinggal' => 'Alamat tinggal',
            'rt' => 'RT',
            'rw' => 'RW',
            'lama_menetap' => 'Lama menetap',
        ],
        3 => [ // Surat Keterangan Usaha
            'nama_usaha' => 'Nama usaha',
            'jenis_usaha' => 'Jenis usaha',
            'alamat_usaha' => 'Alamat usaha',
            'lama_usaha' => 'Lama usaha',
        ],
        4 => [ // SKTM
            'pekerjaan' => 'Pekerjaan',
            'penghasilan_bulanan' => 'Penghasilan per bulan',
            'jumlah_tanggungan' => 'Jumlah tanggungan',
        ],
        5 => [ // Surat Keterangan Kelahiran
            'nama_bayi' => 'Nama bayi',
            'jenis_kelamin_bayi' => 'Jenis kelamin bayi',
            'tempat_lahir_bayi' => 'Tempat lahir bayi',
            'tanggal_lahir_bayi' => 'Tanggal lahir bayi',
            'nama_ayah' => 'Nama ayah',
            'nama_ibu' => 'Nama ibu',
        ],
        6 => [ // Surat Pengantar SKCK
            'pendidikan_terakhir' => 'Pendidikan terakhir',
            'pekerjaan' => 'Pekerjaan',
        ],
    ];

    /** @return array<int, array{label: string, nilai: string}> */
    public static function rincian(int $idSurat, ?array $data): array
    {
        $data ??= [];
        $baris = [];

        foreach (self::LABEL[$idSurat] ?? [] as $kunci => $label) {
            if (isset($data[$kunci]) && $data[$kunci] !== '') {
                $baris[] = ['label' => $label, 'nilai' => self::format($kunci, $data[$kunci])];
            }
            unset($data[$kunci]);
        }

        // Isian di luar daftar (mis. jenis baru) tetap ditampilkan agar tidak hilang.
        foreach ($data as $kunci => $nilai) {
            if (is_scalar($nilai) && $nilai !== '') {
                $baris[] = ['label' => ucfirst(str_replace('_', ' ', (string) $kunci)), 'nilai' => (string) $nilai];
            }
        }

        return $baris;
    }

    private static function format(string $kunci, mixed $nilai): string
    {
        if (str_starts_with($kunci, 'tanggal_')) {
            try {
                return Carbon::parse($nilai)->locale('id')->translatedFormat('j F Y');
            } catch (\Throwable) {
                // pakai nilai apa adanya
            }
        }

        if ($kunci === 'penghasilan_bulanan' && is_numeric($nilai)) {
            return 'Rp '.number_format((float) $nilai, 0, ',', '.');
        }

        return (string) $nilai;
    }
}
