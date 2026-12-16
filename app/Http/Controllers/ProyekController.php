<?php

namespace App\Http\Controllers;

use App\Models\Wilayah;
use App\Support\DataProyek;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ProyekController extends Controller
{
    private const STATUS_PROYEK = [
        'belum_dimulai' => 'Belum Dimulai',
        'persiapan' => 'Persiapan',
        'berjalan' => 'Sedang Berjalan',
        'tertunda' => 'Tertunda',
        'selesai' => 'Selesai',
    ];

    private const STATUS_AUDIT = [
        'baru' => 'Baru',
        'verifikasi' => 'Dalam Verifikasi',
        'ditindaklanjuti' => 'Sedang Ditindaklanjuti',
        'menunggu_info' => 'Menunggu Informasi',
        'selesai' => 'Selesai',
        'tidak_dapat' => 'Tidak Dapat Ditindaklanjuti',
    ];

    private const TRANSISI_AUDIT = [
        'baru' => ['verifikasi', 'tidak_dapat'],
        'verifikasi' => ['ditindaklanjuti', 'menunggu_info', 'tidak_dapat'],
        'ditindaklanjuti' => ['menunggu_info', 'selesai'],
        'menunggu_info' => ['verifikasi', 'ditindaklanjuti', 'tidak_dapat'],
        'selesai' => [],
        'tidak_dapat' => [],
    ];

    public function index(): Response
    {
        return Inertia::render('pegawai/proyek/index', [
            'daftarProyek' => DataProyek::pegawai(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('pegawai/proyek/buat', [
            'opsiDusun' => $this->opsiDusun(),
        ]);
    }

    public function show(string $id): Response
    {
        return Inertia::render('pegawai/proyek/detail', [
            'id' => $id,
            'daftarProyek' => DataProyek::pegawai(),
        ]);
    }

    public function edit(string $id): Response
    {
        return Inertia::render('pegawai/proyek/buat', [
            'id' => $id,
            'daftarProyek' => DataProyek::pegawai(),
            'opsiDusun' => $this->opsiDusun(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $d = $this->validasiProyek($request);
        if ($pesan = $this->cekAturanProgres($d['status'], (int) $d['progres'])) {
            return back()->withErrors(['progres' => $pesan])->withInput();
        }

        $oleh = $request->user()->nama_lengkap;
        $fotoPath = $request->hasFile('foto') ? $request->file('foto')->store('proyek/foto', 'public') : null;
        $dokumentasi = $this->simpanGaleri($request->file('galeri', []), [], now()->format('Y-m-d'), 'Dokumentasi awal');
        $dokumen = $this->simpanDokumen($request->file('dokumen_baru', []));
        $riwayat = [$this->jejak($oleh, 'Proyek dibuat', 'Proyek ditambahkan dengan status '.self::STATUS_PROYEK[$d['status']].'.')];

        $baris = [
            'nama' => trim($d['nama']),
            'kategori' => $d['kategori'],
            'deskripsi' => trim($d['deskripsi']),
            'dusun' => $d['dusun'],
            'lokasi' => trim($d['lokasi']),
            'anggaran' => (int) $d['anggaran'],
            'terpakai' => (int) $d['terpakai'],
            'sumber_dana' => $d['sumberDana'],
            'tahun' => (int) $d['tahun'],
            'mulai' => $d['mulai'],
            'target' => $d['target'],
            'status' => $d['status'],
            'progres' => (int) $d['progres'],
            'foto' => $fotoPath,
            'dokumentasi' => json_encode($dokumentasi),
            'dokumen' => json_encode($dokumen),
            'rincian' => json_encode([]),
            'riwayat' => json_encode($riwayat),
        ];

        // Isi kolom tambahan (kontraktor, volume, koordinat peta) bila tersedia pada tabel proyek.
        $tambahan = [
            'kontraktor' => trim((string) ($d['kontraktor'] ?? '')),
            'volume' => trim((string) ($d['volume'] ?? '')),
            'lat' => $d['lat'] !== null && $d['lat'] !== '' ? (float) $d['lat'] : 0,
            'lng' => $d['lng'] !== null && $d['lng'] !== '' ? (float) $d['lng'] : 0,
        ];
        foreach ($tambahan as $kolom => $nilai) {
            if (Schema::hasColumn('proyek', $kolom)) {
                $baris[$kolom] = $nilai;
            }
        }

        $id = DB::table('proyek')->insertGetId($baris);

        return redirect("/dashboard/pegawai/proyek-audit/{$id}")->with('sukses', 'Proyek berhasil ditambahkan.');
    }

    public function update(Request $request, string $id): RedirectResponse
    {
        $lama = DB::table('proyek')->where('id', $id)->first();
        abort_if(! $lama, 404);

        $d = $this->validasiProyek($request);
        if ($pesan = $this->cekAturanProgres($d['status'], (int) $d['progres'])) {
            return back()->withErrors(['progres' => $pesan])->withInput();
        }

        $oleh = $request->user()->nama_lengkap;
        $baru = [
            'nama' => trim($d['nama']),
            'kategori' => $d['kategori'],
            'deskripsi' => trim($d['deskripsi']),
            'dusun' => $d['dusun'],
            'lokasi' => trim($d['lokasi']),
            'anggaran' => (int) $d['anggaran'],
            'terpakai' => (int) $d['terpakai'],
            'sumber_dana' => $d['sumberDana'],
            'tahun' => (int) $d['tahun'],
            'mulai' => $d['mulai'],
            'target' => $d['target'],
            'status' => $d['status'],
            'progres' => (int) $d['progres'],
        ];

        $catatan = $this->sebutBeda($lama, $baru);

        $fotoPath = $lama->foto ?? null;
        if ($request->hasFile('foto')) {
            if ($fotoPath) {
                Storage::disk('public')->delete($fotoPath);
            }
            $fotoPath = $request->file('foto')->store('proyek/foto', 'public');
            $catatan[] = 'Foto utama diganti';
        }

        $dokumentasiLama = $this->decodeJson($lama->dokumentasi ?? null);
        $galeriBaru = $this->simpanGaleri($request->file('galeri', []), [], now()->format('Y-m-d'));
        if ($galeriBaru !== []) {
            $catatan[] = count($galeriBaru).' foto dokumentasi ditambahkan';
        }

        $dokumenLama = $this->decodeJson($lama->dokumen ?? null);
        $dokumenAkhir = $dokumenLama;
        $dokumenBerubah = false;

        if ($request->boolean('dokumen_sinkron')) {
            $simpanId = array_map('strval', (array) $request->input('dokumen_simpan', []));
            $tetap = [];
            foreach ($dokumenLama as $dok) {
                if (in_array((string) ($dok['id'] ?? ''), $simpanId, true)) {
                    $tetap[] = $dok;
                } else {
                    $dokumenBerubah = true;
                    if (! empty($dok['path'])) {
                        Storage::disk('public')->delete($dok['path']);
                    }
                }
            }
            $dokumenAkhir = $tetap;
        }

        $dokumenBaru = $this->simpanDokumen($request->file('dokumen_baru', []));
        if ($dokumenBaru !== []) {
            $dokumenAkhir = array_merge($dokumenAkhir, $dokumenBaru);
            $dokumenBerubah = true;
        }
        if ($dokumenBerubah) {
            $catatan[] = 'Dokumen pendukung diperbarui';
        }

        $tambahan = [];
        $kandidat = [
            'kontraktor' => trim((string) ($d['kontraktor'] ?? '')),
            'volume' => trim((string) ($d['volume'] ?? '')),
            'lat' => $d['lat'] !== null && $d['lat'] !== '' ? (float) $d['lat'] : 0,
            'lng' => $d['lng'] !== null && $d['lng'] !== '' ? (float) $d['lng'] : 0,
        ];
        foreach ($kandidat as $kolom => $nilai) {
            if (Schema::hasColumn('proyek', $kolom)) {
                $tambahan[$kolom] = $nilai;
                if ((string) ($lama->$kolom ?? '') !== (string) $nilai) {
                    $catatan[] = ucfirst($kolom).' diperbarui';
                }
            }
        }

        if ($catatan === []) {
            return back()->with('galat', 'Tidak ada perubahan untuk disimpan.');
        }

        $riwayat = $this->decodeJson($lama->riwayat ?? null);
        $riwayat[] = $this->jejak($oleh, 'Proyek diperbarui', implode('. ', $catatan).'.');

        DB::table('proyek')->where('id', $id)->update($baru + $tambahan + [
            'foto' => $fotoPath,
            'dokumentasi' => json_encode(array_merge($galeriBaru, $dokumentasiLama)),
            'dokumen' => json_encode($dokumenAkhir),
            'riwayat' => json_encode($riwayat),
        ]);

        return redirect("/dashboard/pegawai/proyek-audit/{$id}")->with('sukses', 'Perubahan proyek disimpan.');
    }

    public function destroy(string $id): RedirectResponse
    {
        $proyek = DB::table('proyek')->where('id', $id)->first();
        abort_if(! $proyek, 404);

        DB::transaction(function () use ($proyek, $id) {
            if (! empty($proyek->foto)) {
                Storage::disk('public')->delete($proyek->foto);
            }
            foreach ($this->decodeJson($proyek->dokumentasi ?? null) as $f) {
                if (! empty($f['path'])) {
                    Storage::disk('public')->delete($f['path']);
                }
            }
            foreach ($this->decodeJson($proyek->dokumen ?? null) as $d) {
                if (! empty($d['path'])) {
                    Storage::disk('public')->delete($d['path']);
                }
            }
            foreach (DB::table('laporan_warga')->where('id_proyek', $id)->pluck('foto') as $fotoLaporan) {
                if (! empty($fotoLaporan)) {
                    Storage::disk('public')->delete($fotoLaporan);
                }
            }

            DB::table('laporan_warga')->where('id_proyek', $id)->delete();
            DB::table('proyek')->where('id', $id)->delete();
        });

        return redirect('/dashboard/pegawai/proyek-audit')->with('sukses', "Proyek \"{$proyek->nama}\" dihapus.");
    }

    public function ubahStatus(Request $request, string $id): RedirectResponse
    {
        $proyek = DB::table('proyek')->where('id', $id)->first();
        abort_if(! $proyek, 404);

        $d = $request->validate([
            'status' => ['required', 'string', Rule::in(array_keys(self::STATUS_PROYEK))],
        ], [
            'status.required' => 'Pilih status proyek.',
            'status.in' => 'Status tidak dikenal.',
        ]);

        if ($proyek->status === $d['status']) {
            return back()->with('galat', 'Status proyek sudah sama.');
        }

        $progresLama = (int) $proyek->progres;
        $progres = $d['status'] === 'selesai' ? 100 : ($d['status'] === 'belum_dimulai' ? 0 : $progresLama);

        $labelLama = self::STATUS_PROYEK[$proyek->status] ?? $proyek->status;
        $labelBaru = self::STATUS_PROYEK[$d['status']];
        $detail = "Status: {$labelLama} → {$labelBaru}.".($progres !== $progresLama ? " Progres: {$progresLama}% → {$progres}%." : '');

        $riwayat = $this->decodeJson($proyek->riwayat ?? null);
        $riwayat[] = $this->jejak($request->user()->nama_lengkap, 'Status diubah', $detail);

        DB::table('proyek')->where('id', $id)->update([
            'status' => $d['status'],
            'progres' => $progres,
            'riwayat' => json_encode($riwayat),
        ]);

        return back()->with('sukses', "Status proyek diubah menjadi {$labelBaru}.");
    }

    public function tambahDokumentasi(Request $request, string $id): RedirectResponse
    {
        $proyek = DB::table('proyek')->where('id', $id)->first();
        abort_if(! $proyek, 404);

        $d = $request->validate([
            'tanggal' => ['required', 'date'],
            'foto' => ['required', 'array', 'min:1'],
            'foto.*' => ['image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'keterangan' => ['nullable', 'array'],
            'keterangan.*' => ['nullable', 'string', 'max:100'],
        ], [
            'foto.required' => 'Pilih minimal satu foto.',
            'foto.min' => 'Pilih minimal satu foto.',
            'foto.*.image' => 'Berkas harus berupa gambar.',
            'foto.*.max' => 'Ukuran setiap foto maksimal 2 MB.',
        ]);

        $baru = $this->simpanGaleri($request->file('foto', []), $d['keterangan'] ?? [], $d['tanggal']);
        $lama = $this->decodeJson($proyek->dokumentasi ?? null);

        $riwayat = $this->decodeJson($proyek->riwayat ?? null);
        $riwayat[] = $this->jejak($request->user()->nama_lengkap, 'Dokumentasi ditambahkan', count($baru).' foto ditambahkan.');

        DB::table('proyek')->where('id', $id)->update([
            'dokumentasi' => json_encode(array_merge($baru, $lama)),
            'riwayat' => json_encode($riwayat),
        ]);

        return back()->with('sukses', count($baru).' foto dokumentasi ditambahkan.');
    }

    public function hapusDokumentasi(Request $request, string $id, string $fotoId): RedirectResponse
    {
        $proyek = DB::table('proyek')->where('id', $id)->first();
        abort_if(! $proyek, 404);

        $lama = $this->decodeJson($proyek->dokumentasi ?? null);
        $target = null;
        $sisa = [];

        foreach ($lama as $f) {
            if ((string) ($f['id'] ?? '') === $fotoId) {
                $target = $f;
            } else {
                $sisa[] = $f;
            }
        }

        if (! $target) {
            return back()->with('galat', 'Foto tidak ditemukan.');
        }

        if (! empty($target['path'])) {
            Storage::disk('public')->delete($target['path']);
        }

        $riwayat = $this->decodeJson($proyek->riwayat ?? null);
        $riwayat[] = $this->jejak(
            $request->user()->nama_lengkap,
            'Dokumentasi dihapus',
            'Foto "'.($target['keterangan'] ?? 'Dokumentasi').'" dihapus.',
        );

        DB::table('proyek')->where('id', $id)->update([
            'dokumentasi' => json_encode($sisa),
            'riwayat' => json_encode($riwayat),
        ]);

        return back()->with('sukses', 'Foto dokumentasi dihapus.');
    }

    public function tanggapiAudit(Request $request, string $id, string $auditId): RedirectResponse
    {
        $proyek = DB::table('proyek')->where('id', $id)->first();
        abort_if(! $proyek, 404);

        $laporan = DB::table('laporan_warga')
            ->where('id', $auditId)
            ->where('id_proyek', $id)
            ->first();
        abort_if(! $laporan, 404);

        $d = $request->validate([
            'isi' => ['required', 'string', 'min:10', 'max:800'],
            'status_baru' => ['nullable', 'string', Rule::in(array_keys(self::STATUS_AUDIT))],
        ], [
            'isi.required' => 'Tanggapan wajib diisi.',
            'isi.min' => 'Tanggapan minimal 10 karakter agar jelas bagi pelapor.',
            'isi.max' => 'Tanggapan maksimal 800 karakter.',
        ]);

        $statusLama = array_key_exists((string) $laporan->status, self::TRANSISI_AUDIT) ? (string) $laporan->status : 'baru';
        if (self::TRANSISI_AUDIT[$statusLama] === []) {
            return back()->with('galat', 'Laporan ini sudah final dan tidak dapat ditanggapi lagi.');
        }

        $statusBaru = ! empty($d['status_baru']) ? $d['status_baru'] : null;
        if ($statusBaru && ! in_array($statusBaru, self::TRANSISI_AUDIT[$statusLama], true)) {
            return back()->with('galat', 'Perubahan status tidak diizinkan.');
        }

        $oleh = $request->user()->nama_lengkap;
        $waktu = now()->format('Y-m-d\TH:i');
        $tanggapan = $this->decodeJson($laporan->tanggapan ?? null);
        $tanggapan[] = [
            'id' => 't-'.Str::lower(Str::random(8)),
            'waktu' => $waktu,
            'oleh' => $oleh,
            'isi' => trim($d['isi']),
            'jenis' => 'tanggapan',
        ];

        $judulLaporan = 'Laporan warga: '.$proyek->nama;
        $riwayat = $this->decodeJson($proyek->riwayat ?? null);

        if ($statusBaru) {
            $labelLama = self::STATUS_AUDIT[$statusLama];
            $labelBaru = self::STATUS_AUDIT[$statusBaru];
            $tanggapan[] = [
                'id' => 't-'.Str::lower(Str::random(8)),
                'waktu' => $waktu,
                'oleh' => $oleh,
                'isi' => "Status diubah dari {$labelLama} menjadi {$labelBaru}.",
                'jenis' => 'status',
            ];
            $riwayat[] = $this->jejak($oleh, 'Status audit diubah', "Laporan \"{$judulLaporan}\": {$labelLama} → {$labelBaru}.");
        } else {
            $riwayat[] = $this->jejak($oleh, 'Tanggapan audit', "Menanggapi laporan \"{$judulLaporan}\".");
        }

        DB::transaction(function () use ($auditId, $id, $statusBaru, $statusLama, $tanggapan, $riwayat) {
            DB::table('laporan_warga')->where('id', $auditId)->update([
                'status' => $statusBaru ?? $statusLama,
                'tanggapan' => json_encode($tanggapan),
            ]);
            DB::table('proyek')->where('id', $id)->update([
                'riwayat' => json_encode($riwayat),
            ]);
        });

        return back()->with('sukses', $statusBaru ? 'Tanggapan terkirim dan status laporan diperbarui.' : 'Tanggapan terkirim.');
    }

    public function simpanRincian(Request $request, string $id, ?string $rincianId = null): RedirectResponse
    {
        $proyek = DB::table('proyek')->where('id', $id)->first();
        abort_if(! $proyek, 404);

        $d = $request->validate([
            'tanggal' => ['required', 'date'],
            'uraian' => ['required', 'string', 'min:3', 'max:160'],
            'kategori' => ['required', 'string', 'max:60'],
            'jumlah' => ['required', 'integer', 'min:1'],
        ], [
            'tanggal.required' => 'Tanggal wajib diisi.',
            'uraian.required' => 'Uraian belanja wajib diisi.',
            'kategori.required' => 'Pilih kategori belanja.',
            'jumlah.min' => 'Nominal harus lebih dari Rp 0.',
        ]);

        $rincian = $this->decodeJson($proyek->rincian ?? null);
        $item = [
            'id' => $rincianId ?: 'r-'.Str::lower(Str::random(8)),
            'tanggal' => $d['tanggal'],
            'uraian' => trim($d['uraian']),
            'kategori' => $d['kategori'],
            'jumlah' => (int) $d['jumlah'],
        ];

        if ($rincianId) {
            $ketemu = false;
            foreach ($rincian as $i => $r) {
                if ((string) ($r['id'] ?? '') === $rincianId) {
                    $rincian[$i] = $item;
                    $ketemu = true;
                    break;
                }
            }
            abort_if(! $ketemu, 404);
            $aksi = 'Rincian dana diubah';
            $pesan = 'Rincian penggunaan dana diperbarui.';
        } else {
            $rincian[] = $item;
            $aksi = 'Rincian dana ditambahkan';
            $pesan = 'Rincian penggunaan dana ditambahkan.';
        }

        $riwayat = $this->decodeJson($proyek->riwayat ?? null);
        $riwayat[] = $this->jejak(
            $request->user()->nama_lengkap,
            $aksi,
            "{$item['uraian']} ({$this->rupiah($item['jumlah'])}).",
        );

        DB::table('proyek')->where('id', $id)->update([
            'rincian' => json_encode(array_values($rincian)),
            'riwayat' => json_encode($riwayat),
        ]);

        return back()->with('sukses', $pesan);
    }

    public function hapusRincian(Request $request, string $id, string $rincianId): RedirectResponse
    {
        $proyek = DB::table('proyek')->where('id', $id)->first();
        abort_if(! $proyek, 404);

        $rincian = $this->decodeJson($proyek->rincian ?? null);
        $target = null;
        $sisa = [];
        foreach ($rincian as $r) {
            if ((string) ($r['id'] ?? '') === $rincianId) {
                $target = $r;
            } else {
                $sisa[] = $r;
            }
        }
        if (! $target) {
            return back()->with('galat', 'Rincian dana tidak ditemukan.');
        }

        $riwayat = $this->decodeJson($proyek->riwayat ?? null);
        $riwayat[] = $this->jejak(
            $request->user()->nama_lengkap,
            'Rincian dana dihapus',
            ($target['uraian'] ?? 'Rincian').' ('.$this->rupiah((int) ($target['jumlah'] ?? 0)).') dihapus.',
        );

        DB::table('proyek')->where('id', $id)->update([
            'rincian' => json_encode($sisa),
            'riwayat' => json_encode($riwayat),
        ]);

        return back()->with('sukses', 'Rincian penggunaan dana dihapus.');
    }

    private function opsiDusun(): array
    {
        $dusun = Wilayah::query()->select('nama_dusun')->distinct()->orderBy('nama_dusun')->pluck('nama_dusun')->filter()->values()->all();

        return $dusun !== [] ? $dusun : ['Krajan', 'Sukamaju', 'Karangrejo', 'Sumberejo'];
    }

    private function validasiProyek(Request $request): array
    {
        return $request->validate([
            'nama' => ['required', 'string', 'min:5', 'max:120'],
            'kategori' => ['required', 'string', 'max:80'],
            'deskripsi' => ['required', 'string', 'min:20', 'max:500'],
            'lokasi' => ['required', 'string', 'max:160'],
            'dusun' => ['required', 'string', 'max:80'],
            'anggaran' => ['required', 'integer', 'min:1'],
            'sumberDana' => ['required', 'string', 'max:80'],
            'tahun' => ['required', 'integer', 'min:2000', 'max:2100'],
            'terpakai' => ['required', 'integer', 'min:0', 'lte:anggaran'],
            'mulai' => ['required', 'date'],
            'target' => ['required', 'date', 'after_or_equal:mulai'],
            'status' => ['required', 'string', Rule::in(array_keys(self::STATUS_PROYEK))],
            'progres' => ['required', 'integer', 'min:0', 'max:100'],
            'kontraktor' => ['nullable', 'string', 'max:150'],
            'volume' => ['nullable', 'string', 'max:200'],
            'lat' => ['nullable', 'numeric', 'between:-90,90'],
            'lng' => ['nullable', 'numeric', 'between:-180,180'],
            'foto' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'galeri' => ['nullable', 'array'],
            'galeri.*' => ['image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'dokumen_baru' => ['nullable', 'array'],
            'dokumen_baru.*' => ['file', 'mimes:pdf,doc,docx,xls,xlsx', 'max:5120'],
        ], [
            'nama.min' => 'Nama proyek minimal 5 karakter.',
            'deskripsi.min' => 'Deskripsi minimal 20 karakter agar jelas bagi warga.',
            'anggaran.min' => 'Total anggaran harus lebih dari Rp 0.',
            'terpakai.lte' => 'Dana digunakan tidak boleh melebihi total anggaran.',
            'target.after_or_equal' => 'Target penyelesaian tidak boleh sebelum tanggal mulai.',
            'foto.max' => 'Ukuran foto utama maksimal 2 MB.',
            'galeri.*.max' => 'Ukuran setiap foto dokumentasi maksimal 2 MB.',
            'dokumen_baru.*.max' => 'Ukuran setiap dokumen maksimal 5 MB.',
        ]);
    }

    private function cekAturanProgres(string $status, int $progres): ?string
    {
        if ($status === 'selesai' && $progres !== 100) {
            return 'Proyek berstatus Selesai harus berprogres 100%.';
        }
        if ($status === 'belum_dimulai' && $progres !== 0) {
            return 'Proyek yang belum dimulai harus berprogres 0%.';
        }

        return null;
    }

    private function simpanGaleri(array $files, array $keterangan, string $tanggal, string $cadangan = 'Dokumentasi proyek'): array
    {
        $hasil = [];
        foreach (array_values($files) as $i => $file) {
            $ket = trim((string) ($keterangan[$i] ?? ''));
            $hasil[] = [
                'id' => 'f-'.Str::lower(Str::random(8)),
                'nama' => $file->getClientOriginalName(),
                'path' => $file->store('proyek/dokumentasi', 'public'),
                'keterangan' => $ket !== '' ? $ket : $cadangan,
                'tanggal' => $tanggal,
            ];
        }

        return $hasil;
    }

    private function simpanDokumen(array $files): array
    {
        $hasil = [];
        foreach ($files as $file) {
            $hasil[] = [
                'id' => 'd-'.Str::lower(Str::random(8)),
                'nama' => $file->getClientOriginalName(),
                'ukuran' => $file->getSize() ?: 0,
                'path' => $file->store('proyek/dokumen', 'public'),
            ];
        }

        return $hasil;
    }

    private function sebutBeda(object $lama, array $baru): array
    {
        $kolom = [
            'nama' => 'Nama',
            'kategori' => 'Kategori',
            'lokasi' => 'Lokasi',
            'dusun' => 'Dusun',
            'sumber_dana' => 'Sumber dana',
            'tahun' => 'Tahun anggaran',
        ];

        $beda = [];
        foreach ($kolom as $k => $label) {
            if ((string) $lama->$k !== (string) $baru[$k]) {
                $beda[] = "{$label}: {$lama->$k} → {$baru[$k]}";
            }
        }
        if ((string) $lama->deskripsi !== (string) $baru['deskripsi']) {
            $beda[] = 'Deskripsi diperbarui';
        }
        if ((int) $lama->anggaran !== $baru['anggaran']) {
            $beda[] = 'Total anggaran: '.$this->rupiah((int) $lama->anggaran).' → '.$this->rupiah($baru['anggaran']);
        }
        if ((int) $lama->terpakai !== $baru['terpakai']) {
            $beda[] = 'Dana digunakan: '.$this->rupiah((int) $lama->terpakai).' → '.$this->rupiah($baru['terpakai']);
        }
        if ((string) $lama->mulai !== $baru['mulai']) {
            $beda[] = "Tanggal mulai: {$lama->mulai} → {$baru['mulai']}";
        }
        if ((string) $lama->target !== $baru['target']) {
            $beda[] = "Target selesai: {$lama->target} → {$baru['target']}";
        }
        if ((string) $lama->status !== $baru['status']) {
            $beda[] = 'Status: '.(self::STATUS_PROYEK[$lama->status] ?? $lama->status).' → '.self::STATUS_PROYEK[$baru['status']];
        }
        if ((int) $lama->progres !== $baru['progres']) {
            $beda[] = "Progres: {$lama->progres}% → {$baru['progres']}%";
        }

        return $beda;
    }

    private function jejak(string $oleh, string $aksi, string $detail): array
    {
        return [
            'id' => 'h-'.Str::lower(Str::random(8)),
            'waktu' => now()->format('Y-m-d\TH:i'),
            'oleh' => $oleh,
            'aksi' => $aksi,
            'detail' => $detail,
        ];
    }

    private function rupiah(int $angka): string
    {
        return 'Rp '.number_format($angka, 0, ',', '.');
    }

    private function decodeJson(?string $json): array
    {
        if (! is_string($json) || trim($json) === '') {
            return [];
        }

        $hasil = json_decode($json, true);

        return is_array($hasil) ? $hasil : [];
    }
}
