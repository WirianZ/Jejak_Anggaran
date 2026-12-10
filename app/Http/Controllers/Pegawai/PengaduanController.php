<?php

namespace App\Http\Controllers\Pegawai;

use App\Http\Controllers\Controller;
use App\Models\Pengaduan;
use Inertia\Inertia;
use Inertia\Response;

class PengaduanController extends Controller
{
    /**
     * Daftar semua pengaduan untuk pegawai.
     * Semua data dikirim sekaligus; cari, filter, dan halaman dikerjakan di React
     * (lihat pages/dashboard/pengaduan.jsx dan shared/pengaduanadapter.js).
     */
    public function index(): Response
    {
        $pengaduan = Pengaduan::query()
            ->with('user:id_user,nama_lengkap')
            ->latest()
            ->get();

        return Inertia::render('dashboard/pengaduan', [
            'pengaduan' => $pengaduan,
        ]);
    }

    // TODO(backend), nanti setelah tabelnya siap. Pegawai TIDAK boleh mengubah judul/isi
    // atau menghapus laporan:
    //   tanggapan($kode)  -> simpan balasan + ubah status + catat riwayat
    //   tolak($kode)      -> wajib alasan, hasil pemeriksaan, catatan untuk warga
    //   arsip($kode)      -> hanya status selesai/ditolak; data tetap tersimpan
    //   pulihkan($kode)   -> kembalikan dari arsip
}