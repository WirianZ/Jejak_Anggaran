<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

// Sementara memakai data contoh. Ganti dengan model profil desa saat tabelnya siap.
class ProfilDesaController extends Controller
{
    public function index()
    {
        return Inertia::render('pegawai/profil-desa/index', ['desa' => [
            'nama' => 'Desa Sukamaju', 'kode' => '32.04.12.2007', 'kecamatan' => 'Cikancung', 'kabupaten' => 'Bandung',
            'provinsi' => 'Jawa Barat', 'kode_pos' => '40396', 'alamat' => 'Jl. Raya Sukamaju No. 12, Kec. Cikancung, Kab. Bandung, Jawa Barat 40396',
            'telepon' => '(022) 555-0142', 'email' => 'pemdes@sukamaju.example', 'website' => 'sukamaju.example',
            'kepala_nama' => 'H. Ahmad Supriatna', 'kepala_nik' => '', 'jabatan' => 'Kepala Desa', 'masa_jabatan' => '2021–2029',
            'sekretaris' => 'Siti Rahmawati',
            'perangkat' => [
                ['nama' => 'Dedi Kurniawan', 'jabatan' => 'Kaur Pemerintahan'],
                ['nama' => 'Rina Marlina', 'jabatan' => 'Kaur Keuangan'],
            ],
            'sejarah' => 'Sukamaju tumbuh dari beberapa permukiman pertanian. Tradisi gotong royong menjadi dasar pembangunan desa hingga kini.',
            'visi_misi' => "Visi: Desa yang mandiri, sejahtera, dan transparan.\nMisi: Tingkatkan mutu layanan, dukung usaha warga, dan libatkan masyarakat dalam pembangunan.",
            'deskripsi' => 'Desa Sukamaju berada di kawasan perbukitan Kabupaten Bandung. Kegiatan warga berpusat pada pertanian, perdagangan lokal, dan usaha rumahan.',
            'batas' => ['utara' => 'Desa Mekarsari', 'timur' => 'Desa Tanjungsari', 'selatan' => 'Desa Cibodas', 'barat' => 'Desa Cikahuripan'],
        ]]);
    }

    public function simpan(Request $request)
    {
        return redirect('/dashboard/pegawai/profil-desa')->with('sukses', 'Tampilan contoh: perubahan belum disimpan ke database.');
    }
}