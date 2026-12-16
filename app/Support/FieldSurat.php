<?php

namespace App\Support;

use App\Models\Surat;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;

/**
 * Daftar isian khusus tiap jenis surat (isi kolom JSON `pengajuan_surat.data`).
 * Jenis bawaan (ID 1–6) memakai daftar LABEL di bawah; jenis surat baru otomatis membaca kolom `surat.isian`.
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

    /** @return array<int, array{key: string, label: string, tipe: string, wajib: bool}> */
    public static function untukForm(Surat $surat): array
    {
        $id = (int) $surat->id_surat;
        if (isset(self::LABEL[$id])) {
            $hasil = [];
            foreach (self::LABEL[$id] as $key => $label) {
                $tipe = str_starts_with($key, 'tanggal_')
                    ? 'Tanggal'
                    : (in_array($key, ['penghasilan_bulanan', 'jumlah_tanggungan'], true) ? 'Angka' : 'Teks');
                $hasil[] = ['key' => $key, 'label' => $label, 'tipe' => $tipe, 'wajib' => true];
            }

            return $hasil;
        }

        $isian = is_array($surat->isian) ? $surat->isian : [];
        $hasil = [];
        $dipakai = [];
        foreach ($isian as $i => $item) {
            $label = trim((string) ($item['label'] ?? ''));
            if ($label === '') {
                continue;
            }
            $dasar = Str::slug($label, '_') ?: 'isian_'.($i + 1);
            $key = $dasar;
            $n = 2;
            while (in_array($key, $dipakai, true)) {
                $key = "{$dasar}_{$n}";
                $n++;
            }
            $dipakai[] = $key;
            $hasil[] = [
                'key' => $key,
                'label' => $label,
                'tipe' => in_array($item['tipe'] ?? 'Teks', ['Teks', 'Angka', 'Tanggal'], true) ? $item['tipe'] : 'Teks',
                'wajib' => (bool) ($item['wajib'] ?? true),
            ];
        }

        return $hasil;
    }

    /** @return array<int, array{label: string, nilai: string}> */
    public static function rincianUntukSurat(Surat $surat, ?array $data): array
    {
        $data ??= [];
        $baris = [];

        foreach (self::untukForm($surat) as $field) {
            $kunci = $field['key'];
            if (isset($data[$kunci]) && $data[$kunci] !== '') {
                $baris[] = ['label' => $field['label'], 'nilai' => self::format($kunci, $data[$kunci], $field['tipe'])];
            }
            unset($data[$kunci]);
        }

        foreach ($data as $kunci => $nilai) {
            if (is_scalar($nilai) && $nilai !== '') {
                $baris[] = ['label' => ucfirst(str_replace('_', ' ', (string) $kunci)), 'nilai' => (string) $nilai];
            }
        }

        return $baris;
    }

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

    private static function format(string $kunci, mixed $nilai, ?string $tipe = null): string
    {
        if ($tipe === 'Tanggal' || str_starts_with($kunci, 'tanggal_')) {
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
