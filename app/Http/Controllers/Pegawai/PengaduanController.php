<?php

namespace App\Http\Controllers\Pegawai;

use App\Http\Controllers\Controller;
use App\Models\Pengaduan;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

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

    public function tanggapan(Request $request, string $kode): RedirectResponse
    {
        $pengaduan = $this->cariDariKode($kode);
        $status = $pengaduan->statusAman();

        $data = $request->validate([
            'isi' => ['required', 'string', 'min:10', 'max:1000'],
            'status_baru' => ['nullable', 'string', Rule::in(array_keys(Pengaduan::TRANSISI))],
        ], [
            'isi.required' => 'Tanggapan wajib diisi.',
            'isi.min' => 'Tanggapan minimal 10 karakter agar jelas bagi pelapor.',
            'isi.max' => 'Tanggapan maksimal 1000 karakter.',
        ]);

        if ($pengaduan->diarsipkan) {
            return back()->with('galat', 'Laporan yang diarsipkan tidak dapat ditanggapi.');
        }

        if (Pengaduan::TRANSISI[$status] === []) {
            return back()->with('galat', 'Laporan ini sudah final.');
        }

        $statusBaru = ! empty($data['status_baru']) ? $data['status_baru'] : null;
        if ($statusBaru && ! in_array($statusBaru, Pengaduan::TRANSISI[$status], true)) {
            return back()->with('galat', 'Perubahan status tidak diizinkan.');
        }

        $isi = trim($data['isi']);
        $namaPegawai = $request->user()->nama_lengkap;
        $waktu = now()->format('Y-m-d\TH:i');

        $komunikasi = $this->komunikasiAwal($pengaduan);
        $komunikasi[] = [
            'id' => 't-'.Str::lower(Str::random(8)),
            'dari' => 'pegawai',
            'nama' => $namaPegawai,
            'waktu' => $waktu,
            'isi' => $isi,
        ];

        $riwayat = $this->riwayatAwal($pengaduan);
        $riwayat[] = $statusBaru
            ? [
                'id' => 'r-'.Str::lower(Str::random(8)),
                'waktu' => $waktu,
                'jenis' => 'status',
                'oleh' => $namaPegawai,
                'dari' => $status,
                'ke' => $statusBaru,
                'keterangan' => $isi,
            ]
            : [
                'id' => 'r-'.Str::lower(Str::random(8)),
                'waktu' => $waktu,
                'jenis' => 'tanggapan',
                'oleh' => $namaPegawai,
                'keterangan' => $isi,
            ];

        $pengaduan->update([
            'status' => $statusBaru ?? $status,
            'ditangani_oleh' => $pengaduan->ditangani_oleh ?: $namaPegawai,
            'tanggapan' => $isi,
            'komunikasi' => $komunikasi,
            'riwayat' => $riwayat,
        ]);

        return back()->with('sukses', $statusBaru ? 'Tanggapan terkirim dan status diperbarui.' : 'Tanggapan terkirim.');
    }

    public function tolak(Request $request, string $kode): RedirectResponse
    {
        $pengaduan = $this->cariDariKode($kode);
        $status = $pengaduan->statusAman();

        $data = $request->validate([
            'alasan' => ['required', 'string', Rule::in(Pengaduan::ALASAN_TOLAK)],
            'hasil_pemeriksaan' => ['required', 'string', 'min:20'],
            'catatan_warga' => ['required', 'string', 'min:20'],
        ], [
            'alasan.required' => 'Pilih alasan penolakan.',
            'alasan.in' => 'Alasan penolakan tidak valid.',
            'hasil_pemeriksaan.required' => 'Hasil pemeriksaan wajib diisi.',
            'hasil_pemeriksaan.min' => 'Hasil pemeriksaan minimal 20 karakter.',
            'catatan_warga.required' => 'Catatan untuk warga wajib diisi.',
            'catatan_warga.min' => 'Catatan untuk warga minimal 20 karakter.',
        ]);

        if ($pengaduan->diarsipkan) {
            return back()->with('galat', 'Laporan yang diarsipkan tidak dapat ditolak.');
        }

        if (! in_array($status, Pengaduan::BISA_TOLAK, true)) {
            return back()->with('galat', 'Laporan hanya dapat ditolak setelah penyelidikan dimulai.');
        }

        $namaPegawai = $request->user()->nama_lengkap;
        $waktu = now()->format('Y-m-d\TH:i');
        $hasil = trim($data['hasil_pemeriksaan']);
        $catatan = trim($data['catatan_warga']);

        $komunikasi = $this->komunikasiAwal($pengaduan);
        $komunikasi[] = [
            'id' => 't-'.Str::lower(Str::random(8)),
            'dari' => 'pegawai',
            'nama' => $namaPegawai,
            'waktu' => $waktu,
            'isi' => $catatan,
        ];

        $riwayat = $this->riwayatAwal($pengaduan);
        $riwayat[] = [
            'id' => 'r-'.Str::lower(Str::random(8)),
            'waktu' => $waktu,
            'jenis' => 'tolak',
            'oleh' => $namaPegawai,
            'dari' => $status,
            'ke' => 'ditolak',
            'keterangan' => $data['alasan'],
        ];

        $pengaduan->update([
            'status' => 'ditolak',
            'ditangani_oleh' => $pengaduan->ditangani_oleh ?: $namaPegawai,
            'tanggapan' => $catatan,
            'penolakan' => [
                'alasan' => $data['alasan'],
                'hasil_pemeriksaan' => $hasil,
                'catatan_warga' => $catatan,
                'tanggal' => now()->format('Y-m-d'),
                'pegawai' => $namaPegawai,
            ],
            'komunikasi' => $komunikasi,
            'riwayat' => $riwayat,
        ]);

        return back()->with('sukses', 'Laporan ditolak. Alasan dan hasil pemeriksaan tercatat di riwayat.');
    }

    public function arsip(Request $request, string $kode): RedirectResponse
    {
        $pengaduan = $this->cariDariKode($kode);
        $status = $pengaduan->statusAman();

        if (! in_array($status, Pengaduan::BISA_ARSIP, true)) {
            return back()->with('galat', 'Hanya laporan berstatus Selesai atau Ditolak yang dapat diarsipkan.');
        }

        if ($pengaduan->diarsipkan) {
            return back()->with('galat', 'Laporan sudah diarsipkan.');
        }

        $riwayat = $this->riwayatAwal($pengaduan);
        $riwayat[] = [
            'id' => 'r-'.Str::lower(Str::random(8)),
            'waktu' => now()->format('Y-m-d\TH:i'),
            'jenis' => 'arsip',
            'oleh' => $request->user()->nama_lengkap,
            'keterangan' => 'Dipindahkan ke arsip pegawai; data laporan tetap tersimpan.',
        ];

        $pengaduan->update([
            'diarsipkan' => true,
            'riwayat' => $riwayat,
        ]);

        return back()->with('sukses', 'Laporan diarsipkan. Data tetap tersimpan dan warga masih bisa melacaknya.');
    }

    public function pulihkan(Request $request, string $kode): RedirectResponse
    {
        $pengaduan = $this->cariDariKode($kode);

        if (! $pengaduan->diarsipkan) {
            return back()->with('galat', 'Laporan tidak berada di arsip.');
        }

        $riwayat = $this->riwayatAwal($pengaduan);
        $riwayat[] = [
            'id' => 'r-'.Str::lower(Str::random(8)),
            'waktu' => now()->format('Y-m-d\TH:i'),
            'jenis' => 'pulihkan',
            'oleh' => $request->user()->nama_lengkap,
            'keterangan' => 'Dikembalikan ke daftar aktif.',
        ];

        $pengaduan->update([
            'diarsipkan' => false,
            'riwayat' => $riwayat,
        ]);

        return back()->with('sukses', 'Laporan dikembalikan ke daftar aktif.');
    }

    public function lampiran(string $kode, string $lampiranId): StreamedResponse
    {
        $pengaduan = $this->cariDariKode($kode);
        $target = collect(is_array($pengaduan->lampiran) ? $pengaduan->lampiran : [])
            ->first(fn ($l) => (string) ($l['id'] ?? '') === $lampiranId);

        abort_if(! $target || empty($target['path']) || ! Storage::disk('local')->exists($target['path']), 404);

        return Storage::disk('local')->response($target['path'], $target['nama'] ?? basename($target['path']));
    }

    private function cariDariKode(string $kode): Pengaduan
    {
        $id = preg_match('/^ADU-\d{4}-(\d+)$/i', $kode, $cocok)
            ? (int) $cocok[1]
            : (ctype_digit($kode) ? (int) $kode : 0);

        abort_if($id <= 0, 404);

        return Pengaduan::with('user:id_user,nama_lengkap')->findOrFail($id);
    }

    private function komunikasiAwal(Pengaduan $p): array
    {
        if (is_array($p->komunikasi) && $p->komunikasi !== []) {
            return $p->komunikasi;
        }

        if (is_string($p->tanggapan) && trim($p->tanggapan) !== '') {
            return [[
                'id' => 't'.$p->id,
                'dari' => 'pegawai',
                'nama' => $p->ditangani_oleh ?: 'Pegawai',
                'waktu' => $p->updated_at?->format('Y-m-d\TH:i') ?? now()->format('Y-m-d\TH:i'),
                'isi' => $p->tanggapan,
            ]];
        }

        return [];
    }

    private function riwayatAwal(Pengaduan $p): array
    {
        if (is_array($p->riwayat) && $p->riwayat !== []) {
            return $p->riwayat;
        }

        $nama = $p->anonim ? 'Pelapor anonim' : ($p->user?->nama_lengkap ?? 'Warga');

        return [[
            'id' => 'd'.$p->id,
            'waktu' => $p->created_at?->format('Y-m-d\TH:i') ?? now()->format('Y-m-d\TH:i'),
            'jenis' => 'dibuat',
            'oleh' => $nama,
            'keterangan' => 'Laporan diterima sistem.',
        ]];
    }
}
