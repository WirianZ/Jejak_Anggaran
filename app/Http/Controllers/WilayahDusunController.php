<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

// Sementara memakai data contoh. Ganti ContohDusun::semua() dengan query model saat tabelnya siap.
class WilayahDusunController extends Controller
{
    public function index()
    {
        return Inertia::render('pegawai/wilayah-dusun/index', ['dusun' => self::semua()]);
    }

    public function show(int $id)
    {
        return Inertia::render('pegawai/wilayah-dusun/detail', ['dusun' => self::cari($id)]);
    }

    public function create()
    {
        return Inertia::render('pegawai/wilayah-dusun/form', ['dusun' => null]);
    }

    public function edit(int $id)
    {
        return Inertia::render('pegawai/wilayah-dusun/form', ['dusun' => self::cari($id)]);
    }

    public function simpan(Request $request)
    {
        return redirect('/dashboard/pegawai/wilayah-dusun')->with('sukses', 'Tampilan contoh: data belum disimpan ke database.');
    }

    private static function cari(int $id): array
    {
        return collect(self::semua())->firstWhere('id', $id) ?? abort(404);
    }

    private static function semua(): array
    {
        $struktur = [
            ['rw' => '001', 'ketua' => 'Asep Mulyana', 'rt' => [['no' => '001', 'ketua' => 'Hendra Gunawan'], ['no' => '002', 'ketua' => 'Wati Ningsih']]],
            ['rw' => '002', 'ketua' => 'Ida Farida', 'rt' => [['no' => '003', 'ketua' => 'Rahmat Hidayat'], ['no' => '004', 'ketua' => 'Yani Suryani']]],
        ];
        $riwayat = [
            ['judul' => 'Struktur RT/RW diperbarui', 'waktu' => '6 Des 2026 · 09.15 · Admin Desa', 'ket' => 'Data pengurus RT disesuaikan.'],
            ['judul' => 'Kepala dusun ditetapkan', 'waktu' => '24 Nov 2026 · 10.20 · Admin Desa', 'ket' => 'Ditetapkan sebagai kepala dusun.'],
            ['judul' => 'Data dusun dibuat', 'waktu' => '18 Nov 2026 · 08.45 · Admin Desa', 'ket' => 'Dusun ditambahkan ke daftar wilayah.'],
        ];
        $dasar = ['alamat' => 'Jl. Raya Cibodas No. 12, Desa Sukamaju', 'deskripsi' => 'Wilayah permukiman di sepanjang jalan desa dengan lahan pertanian di bagian utara.', 'penduduk' => ['jiwa' => 684, 'kk' => 212], 'struktur' => $struktur, 'riwayat' => $riwayat];
        $kepala = fn ($n, $nik, $tel) => ['nama' => $n, 'nik' => $nik, 'telepon' => $tel];

        return [
            $dasar + ['id' => 1, 'kode' => 'DSN-001', 'nama' => 'Cibodas', 'keterangan' => 'Permukiman dan pertanian', 'rt' => 4, 'rw' => 2, 'kepala' => $kepala('Dedi Suhendar', '•••• •••• •••• 0021', '+62 8•• •••• 3412')],
            $dasar + ['id' => 2, 'kode' => 'DSN-002', 'nama' => 'Cikawung', 'keterangan' => 'Sentra usaha rumahan', 'rt' => 3, 'rw' => 1, 'kepala' => $kepala('Siti Rohmah', '•••• •••• •••• 0034', '+62 8•• •••• 1120')],
            $dasar + ['id' => 3, 'kode' => 'DSN-003', 'nama' => 'Sukaluyu', 'keterangan' => 'Perkebunan dan permukiman', 'rt' => 3, 'rw' => 1, 'kepala' => null],
        ];
    }
}