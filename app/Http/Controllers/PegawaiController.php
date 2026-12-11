<?php

namespace App\Http\Controllers;

use App\Models\PengajuanSurat;
use App\Models\Surat;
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
                // Rincian per status untuk grafik komposisi.
                'perbaikan' => (int) ($hitung[PengajuanSurat::PERBAIKAN] ?? 0),
                'ditolak' => (int) ($hitung[PengajuanSurat::DITOLAK] ?? 0),
                'diverifikasi' => (int) ($hitung[PengajuanSurat::DIVERIFIKASI] ?? 0),
                'ttd' => (int) ($hitung[PengajuanSurat::TTD] ?? 0),
            ],
            'analitik' => $this->analitik(),
        ]);
    }

    /**
     * Data untuk grafik dan sorotan dashboard: tren 14 hari, jenis surat terbanyak,
     * perbandingan bulan ini dengan bulan lalu, dan pengajuan yang paling lama menunggu.
     */
    private function analitik(): array
    {
        $mulaiTren = now()->subDays(13)->startOfDay();
        $perHari = PengajuanSurat::where('created_at', '>=', $mulaiTren)
            ->selectRaw('DATE(created_at) as tgl, count(*) as jumlah')
            ->groupBy('tgl')
            ->pluck('jumlah', 'tgl');

        $tren = collect(range(0, 13))->map(function (int $i) use ($mulaiTren, $perHari) {
            $tgl = $mulaiTren->copy()->addDays($i)->format('Y-m-d');

            return ['tanggal' => $tgl, 'jumlah' => (int) ($perHari[$tgl] ?? 0)];
        })->all();

        $jenis = PengajuanSurat::selectRaw('id_surat, count(*) as jumlah')
            ->groupBy('id_surat')
            ->orderByDesc('jumlah')
            ->limit(5)
            ->get();
        $namaSurat = Surat::whereIn('id_surat', $jenis->pluck('id_surat'))->pluck('nama_surat', 'id_surat');
        $perJenis = $jenis->map(fn ($r) => [
            'nama' => $namaSurat[$r->id_surat] ?? '—',
            'jumlah' => (int) $r->jumlah,
        ])->values()->all();

        $awalBulanIni = now()->startOfMonth();
        $awalBulanLalu = now()->subMonthNoOverflow()->startOfMonth();

        $terlama = PengajuanSurat::with(['surat', 'pemohon'])
            ->where('status', PengajuanSurat::DIAJUKAN)
            ->orderBy('created_at')
            ->first();

        return [
            'tren' => $tren,
            'perJenis' => $perJenis,
            'masukHariIni' => PengajuanSurat::where('created_at', '>=', now()->startOfDay())->count(),
            'bulanIni' => PengajuanSurat::where('created_at', '>=', $awalBulanIni)->count(),
            'bulanLalu' => PengajuanSurat::where('created_at', '>=', $awalBulanLalu)->where('created_at', '<', $awalBulanIni)->count(),
            // Pengajuan yang menunggu verifikasi lebih dari 3 hari.
            'terlambat' => PengajuanSurat::where('status', PengajuanSurat::DIAJUKAN)->where('created_at', '<', now()->subDays(3)->startOfDay())->count(),
            'terlama' => $terlama ? $terlama->ringkas() + [
                'hari' => (int) $terlama->created_at->copy()->startOfDay()->diffInDays(now()->startOfDay()),
            ] : null,
        ];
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
