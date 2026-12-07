<?php

namespace App\Http\Controllers;

use App\Models\PengajuanSurat;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class PegawaiController extends Controller
{
    /**
     * Data profil pegawai ($pegawai) dan notifikasi dibagikan ke semua halaman pegawai
     * oleh HandleInertiaRequests, jadi di sini hanya data khusus dashboard.
     */
    public function dashboard(): Response
    {
        $pengajuan = PengajuanSurat::with(['surat', 'pemohon'])
            ->orderByDesc('created_at')
            ->orderByDesc('id_pengajuan')
            ->limit(100)
            ->get()
            ->map(fn (PengajuanSurat $p) => $p->ringkas())
            ->values();

        $hitung = PengajuanSurat::selectRaw('status, count(*) as jumlah')->groupBy('status')->pluck('jumlah', 'status');

        return Inertia::render('dashboard/pegawai', [
            'pengajuan' => $pengajuan,
            'statistik' => [
                'total' => (int) $hitung->sum(),
                'menunggu' => (int) ($hitung[PengajuanSurat::DIAJUKAN] ?? 0),
                'diproses' => (int) (($hitung[PengajuanSurat::DIVERIFIKASI] ?? 0) + ($hitung[PengajuanSurat::TTD] ?? 0)),
                'selesai' => (int) ($hitung[PengajuanSurat::TERBIT] ?? 0),
            ],
        ]);
    }

    public function updateFoto(Request $request): RedirectResponse
    {
        $request->validate([
            'foto' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ], [
            'foto.required' => 'Pilih foto terlebih dahulu.',
            'foto.image' => 'Berkas harus berupa gambar.',
            'foto.mimes' => 'Format foto harus JPG, PNG, atau WebP.',
            'foto.max' => 'Ukuran foto maksimal 2 MB.',
            'foto.uploaded' => 'Foto gagal diunggah. Pastikan ukurannya maksimal 2 MB.',
        ]);

        $user = $request->user();
        $fotoLama = $user->foto;

        // Nama berkas diacak oleh Laravel, jadi browser tidak menampilkan foto lama dari cache.
        $user->update(['foto' => $request->file('foto')->store('foto-profil', 'public')]);

        if ($fotoLama) {
            Storage::disk('public')->delete($fotoLama);
        }

        return back();
    }
}
