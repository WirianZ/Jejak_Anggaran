<?php

namespace App\Http\Controllers;

use App\Models\LampiranSurat;
use App\Models\PengajuanSurat;
use App\Models\Surat;
use App\Support\FieldSurat;
use App\Support\TemplateSurat;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class ManajemenSuratController extends Controller
{
    private const PER_HALAMAN = 10;

    public function index(Request $request): Response
    {
        $kata = trim((string) $request->query('q', ''));
        $status = $request->query('status');
        $jenis = $request->query('jenis');
        $dari = $this->tanggalValid($request->query('dari'));
        $sampai = $this->tanggalValid($request->query('sampai'));
        $prosesDari = $this->tanggalValid($request->query('proses_dari'));
        $prosesSampai = $this->tanggalValid($request->query('proses_sampai'));

        $halaman = PengajuanSurat::query()
            ->with(['surat', 'pemohon'])
            ->when($kata !== '', function ($query) use ($kata) {
                $query->where(function ($w) use ($kata) {
                    $w->where('nomor', 'like', "%{$kata}%")
                        ->orWhereHas('pemohon', fn ($p) => $p
                            ->where('nama_lengkap', 'like', "%{$kata}%")
                            ->orWhere('nik', 'like', "%{$kata}%"));
                });
            })
            ->when(in_array($status, PengajuanSurat::SEMUA_STATUS, true), fn ($q) => $q->where('status', $status))
            ->when(is_string($jenis) && ctype_digit($jenis), fn ($q) => $q->where('id_surat', (int) $jenis))
            ->when($dari, fn ($q) => $q->whereDate('created_at', '>=', $dari))
            ->when($sampai, fn ($q) => $q->whereDate('created_at', '<=', $sampai))
            ->when($prosesDari, fn ($q) => $q->whereNotNull('id_pegawai')->whereDate('updated_at', '>=', $prosesDari))
            ->when($prosesSampai, fn ($q) => $q->whereNotNull('id_pegawai')->whereDate('updated_at', '<=', $prosesSampai))
            ->orderByDesc('created_at')
            ->orderByDesc('id_pengajuan')
            ->paginate(self::PER_HALAMAN)
            ->withQueryString();

        return Inertia::render('pegawai/surat/index', [
            'pengajuan' => $halaman->getCollection()->map(fn (PengajuanSurat $p) => [
                ...$p->ringkas(),
                'diproses' => $p->id_pegawai ? $p->updated_at?->format('Y-m-d') : null,
            ])->values(),
            'paginasi' => [
                'halaman' => $halaman->currentPage(),
                'jumlahHalaman' => $halaman->lastPage(),
                'total' => $halaman->total(),
                'ukuran' => $halaman->perPage(),
            ],
            'filter' => [
                'q' => $kata,
                'status' => in_array($status, PengajuanSurat::SEMUA_STATUS, true) ? $status : null,
                'jenis' => is_string($jenis) && ctype_digit($jenis) ? $jenis : null,
                'dari' => $dari,
                'sampai' => $sampai,
                'proses_dari' => $prosesDari,
                'proses_sampai' => $prosesSampai,
            ],
            'opsiJenis' => Surat::orderBy('id_surat')->get(['id_surat', 'nama_surat'])
                ->map(fn ($s) => ['value' => (string) $s->id_surat, 'label' => $s->nama_surat])->values(),
            'hitung' => PengajuanSurat::selectRaw('status, count(*) as jumlah')->groupBy('status')->pluck('jumlah', 'status'),
        ]);
    }

    public function show(PengajuanSurat $pengajuan): Response
    {
        $pengajuan->load(['surat', 'pemohon', 'pegawai', 'lampiran', 'riwayat.pengguna', 'suratTerbit']);
        $pemohon = $pengajuan->pemohon;

        return Inertia::render('pegawai/surat/detail', [
            'pengajuan' => [
                ...$pengajuan->ringkas(),
                'keperluan' => $pengajuan->keperluan,
                'catatan' => $pengajuan->catatan_pegawai,
                'diajukan' => $pengajuan->created_at?->locale('id')->translatedFormat('j F Y, H:i'),
                'penangan' => $pengajuan->pegawai?->nama_lengkap,
                'pemohonDetail' => [
                    'nama' => $pemohon?->nama_lengkap,
                    'nik' => $pemohon?->nik,
                    'no_kk' => $pemohon?->no_kk,
                    'no_hp' => $pemohon?->no_hp,
                    'alamat' => $pemohon?->alamat,
                ],
                'rincian' => $pengajuan->surat
                    ? FieldSurat::rincianUntukSurat($pengajuan->surat, $pengajuan->data)
                    : FieldSurat::rincian((int) $pengajuan->id_surat, $pengajuan->data),
                'lampiran' => $pengajuan->lampiran->map(fn ($l) => [
                    'id' => $l->id_lampiran,
                    'jenis' => $l->jenis,
                    'nama' => $l->nama_asli,
                    'terverifikasi' => (bool) ($l->terverifikasi ?? false),
                    'url' => '/dashboard/pegawai/manajemen-surat/'.$pengajuan->id_pengajuan.'/lampiran/'.$l->id_lampiran,
                ])->values(),
                'riwayat' => $pengajuan->riwayat->map(fn ($r) => [
                    'id' => $r->id_riwayat,
                    'status' => $r->status,
                    'oleh' => $r->pengguna?->nama_lengkap,
                    'catatan' => $r->catatan,
                    'waktu' => $r->created_at?->locale('id')->translatedFormat('j F Y, H:i'),
                ])->values(),
                'aksi' => $pengajuan->aksiTersedia(),
                'templateTersedia' => TemplateSurat::ada((int) $pengajuan->id_surat),
                'surat' => $pengajuan->suratTerbit ? [
                    'nomor' => $pengajuan->suratTerbit->nomor_surat,
                    'tanggal' => $pengajuan->suratTerbit->tanggal_surat?->locale('id')->translatedFormat('j F Y'),
                    'penandatangan' => $pengajuan->suratTerbit->penandatangan_nama.' ('.$pengajuan->suratTerbit->penandatangan_jabatan.')',
                    'pdfUrl' => '/dashboard/pegawai/manajemen-surat/'.$pengajuan->id_pengajuan.'/surat.pdf',
                ] : null,
            ],
        ]);
    }

    public function lampiran(PengajuanSurat $pengajuan, LampiranSurat $lampiran)
    {
        abort_unless((int) $lampiran->id_pengajuan === (int) $pengajuan->id_pengajuan, 404);
        abort_unless($lampiran->path && Storage::disk('local')->exists($lampiran->path), 404);

        return Storage::disk('local')->response($lampiran->path, $lampiran->nama_asli, [
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }

    public function periksaLampiran(Request $request, PengajuanSurat $pengajuan, LampiranSurat $lampiran): RedirectResponse
    {
        abort_unless((int) $lampiran->id_pengajuan === (int) $pengajuan->id_pengajuan, 404);
        $data = $request->validate(['terverifikasi' => ['required', 'boolean']]);
        $lampiran->update(['terverifikasi' => $data['terverifikasi']]);

        return back();
    }

    private function tanggalValid(mixed $nilai): ?string
    {
        return is_string($nilai) && preg_match('/^\d{4}-\d{2}-\d{2}$/', $nilai) ? $nilai : null;
    }

    public function verifikasi(Request $request, PengajuanSurat $pengajuan): RedirectResponse
    {
        return $this->proses($request, $pengajuan, 'verifikasi', 'Pengajuan diverifikasi.');
    }

    public function perbaikan(Request $request, PengajuanSurat $pengajuan): RedirectResponse
    {
        return $this->proses($request, $pengajuan, 'perbaikan', 'Permintaan perbaikan dikirim ke warga.', true);
    }

    public function tolak(Request $request, PengajuanSurat $pengajuan): RedirectResponse
    {
        return $this->proses($request, $pengajuan, 'tolak', 'Pengajuan ditolak.', true);
    }

    private function proses(Request $request, PengajuanSurat $pengajuan, string $aksi, string $pesan, bool $wajibCatatan = false): RedirectResponse
    {
        $catatan = null;
        if ($wajibCatatan) {
            $catatan = $request->validate(
                ['catatan' => ['required', 'string', 'min:5', 'max:500']],
                [
                    'catatan.required' => 'Catatan wajib diisi.',
                    'catatan.min' => 'Catatan terlalu singkat (minimal 5 karakter).',
                    'catatan.max' => 'Catatan maksimal 500 karakter.',
                ],
            )['catatan'];
        }

        $aturan = PengajuanSurat::AKSI[$aksi];
        $pegawaiId = $request->user()->getKey();

        // Baris dikunci lalu statusnya dicek ulang, supaya dua pegawai tidak memproses pengajuan yang sama bersamaan.
        $berhasil = DB::transaction(function () use ($pengajuan, $aturan, $catatan, $pegawaiId) {
            $baru = PengajuanSurat::whereKey($pengajuan->getKey())->lockForUpdate()->first();

            if (! $baru || ! in_array($baru->status, $aturan['dari'], true)) {
                return false;
            }

            $baru->update([
                'status' => $aturan['ke'],
                'id_pegawai' => $pegawaiId,
                'catatan_pegawai' => $catatan,
            ]);
            $baru->riwayat()->create([
                'status' => $aturan['ke'],
                'id_user' => $pegawaiId,
                'catatan' => $catatan,
            ]);

            return true;
        });

        if (! $berhasil) {
            return back()->with('galat', 'Status pengajuan sudah berubah atau tidak bisa diproses lagi. Halaman telah dimuat ulang.');
        }

        return back()->with('sukses', $pesan);
    }
}
