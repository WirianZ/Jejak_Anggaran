<?php

namespace App\Http\Controllers;

use App\Models\ProfilDesa;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class ProfilDesaController extends Controller
{
    private const URL = '/dashboard/pegawai/profil-desa';

    // Nama di halaman (React) => nama kolom di tabel master_desa.
    private const KOLOM = [
        'nama' => 'nama_desa',
        'kode' => 'kode_desa',
        'kecamatan' => 'kecamatan',
        'kabupaten' => 'kabupaten',
        'provinsi' => 'provinsi',
        'kode_pos' => 'kode_pos',
        'alamat' => 'alamat',
        'telepon' => 'no_hp',
        'email' => 'email',
        'website' => 'website',
        'kepala_nama' => 'kepala_nama',
        'kepala_nik' => 'kepala_nik',
        'jabatan' => 'jabatan_kepala',
        'masa_jabatan' => 'masa_jabatan',
        'sekretaris' => 'sekretaris',
        'sejarah' => 'sejarah',
        'visi_misi' => 'visi_misi',
        'deskripsi' => 'deskripsi',
    ];

    private const ARAH = ['utara', 'timur', 'selatan', 'barat'];

    public function index()
    {
        return Inertia::render('pegawai/profil-desa/index', [
            'desa' => $this->bentuk(ProfilDesa::with('perangkat')->first()),
        ]);
    }

    public function simpan(Request $request)
    {
        $data = $request->validate([
            'nama' => ['required', 'string', 'max:100'],
            'kode' => ['nullable', 'string', 'max:30'],
            'kecamatan' => ['required', 'string', 'max:100'],
            'kabupaten' => ['required', 'string', 'max:100'],
            'provinsi' => ['nullable', 'string', 'max:100'],
            'kode_pos' => ['nullable', 'string', 'max:5'],
            'alamat' => ['required', 'string', 'max:500'],
            'telepon' => ['nullable', 'string', 'max:20'],
            'email' => ['nullable', 'email', 'max:100'],
            'website' => ['nullable', 'string', 'max:150'],
            'kepala_nama' => ['nullable', 'string', 'max:100'],
            'kepala_nik' => ['nullable', 'digits:16'],
            'jabatan' => ['nullable', 'string', 'max:100'],
            'masa_jabatan' => ['nullable', 'string', 'max:50'],
            'sekretaris' => ['nullable', 'string', 'max:100'],
            'sejarah' => ['nullable', 'string', 'max:5000'],
            'visi_misi' => ['nullable', 'string', 'max:5000'],
            'deskripsi' => ['nullable', 'string', 'max:5000'],
            'batas' => ['nullable', 'array'],
            'batas.*' => ['nullable', 'string', 'max:100'],
            'perangkat' => ['nullable', 'array', 'max:50'],
            'perangkat.*.nama' => ['nullable', 'string', 'max:100'],
            'perangkat.*.jabatan' => ['nullable', 'string', 'max:100'],
        ], [
            'nama.required' => 'Nama desa wajib diisi.',
            'kecamatan.required' => 'Kecamatan wajib diisi.',
            'kabupaten.required' => 'Kabupaten wajib diisi.',
            'alamat.required' => 'Alamat wajib diisi.',
            'kepala_nik.digits' => 'NIK kepala desa harus 16 digit.',
            'email.email' => 'Format email tidak valid.',
        ]);

        DB::transaction(function () use ($data) {
            $atribut = [];
            foreach (self::KOLOM as $ui => $db) {
                $atribut[$db] = $data[$ui] ?? null;
            }
            foreach (self::ARAH as $arah) {
                $atribut["batas_{$arah}"] = $data['batas'][$arah] ?? null;
            }

            $desa = ProfilDesa::first() ?? new ProfilDesa;
            $desa->fill($atribut)->save();

            // Daftar perangkat disimpan ulang seluruhnya; baris tanpa nama dibuang.
            $desa->perangkat()->delete();
            $urutan = 0;
            foreach ($data['perangkat'] ?? [] as $p) {
                if (blank($p['nama'] ?? null)) {
                    continue;
                }
                $desa->perangkat()->create(['nama' => $p['nama'], 'jabatan' => $p['jabatan'] ?? null, 'urutan' => ++$urutan]);
            }
        });

        return redirect(self::URL)->with('sukses', 'Profil desa berhasil disimpan.');
    }

    /** Bentuk yang dibaca halaman. Profil belum dibuat: semua kolom kosong. */
    private function bentuk(?ProfilDesa $d): array
    {
        $hasil = [];
        foreach (self::KOLOM as $ui => $db) {
            $hasil[$ui] = $d?->{$db} ?? '';
        }
        foreach (self::ARAH as $arah) {
            $hasil['batas'][$arah] = $d?->{"batas_{$arah}"} ?? '';
        }
        $hasil['perangkat'] = $d
            ? $d->perangkat->map(fn ($p) => ['nama' => $p->nama, 'jabatan' => $p->jabatan ?? ''])->values()->all()
            : [];

        return $hasil;
    }
}
