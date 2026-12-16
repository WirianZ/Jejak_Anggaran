<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\FaqController;
use App\Http\Controllers\ManajemenSuratController;
use App\Http\Controllers\MasterJenisSuratController;
use App\Http\Controllers\MasterUserController;
use App\Http\Controllers\Pegawai\PengaduanController;
use App\Http\Controllers\PegawaiController;
use App\Http\Controllers\ProfilDesaController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProyekController;
use App\Http\Controllers\SuratTerbitController;
use App\Http\Controllers\TransparansiPdfController;
use App\Http\Controllers\WargaSuratController;
use App\Http\Controllers\WilayahDusunController;
use App\Models\Faq;
use App\Models\PengajuanSurat;
use App\Models\ProfilDesa;
use App\Models\Surat;
use App\Models\User;
use App\Support\DataProyek;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Str;
use Inertia\Inertia;
use App\Http\Controllers\BukuKasController;

Route::get('/', function () {
    $proyek = DataProyek::publik();
    $transparansi = \App\Support\DataKas::landing();
    $desa = ProfilDesa::first();

    $nomorWa = null;
    if ($desa && filled($desa->no_hp)) {
        $digit = preg_replace('/\D+/', '', (string) $desa->no_hp);
        if (str_starts_with($digit, '0')) {
            $digit = '62'.substr($digit, 1);
        } elseif ($digit !== '' && ! str_starts_with($digit, '62')) {
            $digit = '62'.$digit;
        }
        $nomorWa = strlen($digit) >= 9 ? $digit : null;
    }

    return Inertia::render('landing/home', [
        'faq' => Faq::untukLanding(),
        'proyek' => $proyek,
        'fotoProyek' => DataProyek::fotoPublik(),
        'transparansi' => $transparansi,
        'layananSurat' => Surat::where('aktif', true)->orderBy('id_surat')->get()->map(fn (Surat $s) => [
            'id' => (string) $s->id_surat,
            'title' => $s->nama_surat,
            'description' => filled($s->deskripsi) ? $s->deskripsi : 'Pengajuan surat desa secara mandiri dan transparan.',
            'badge' => 'Layanan Desa',
            'price' => 'Rp 0',
            'estimate' => '1–2 hari kerja',
        ])->values()->all(),
        'infoStrip' => [
            'pagu' => (int) ($transparansi['pagu'] ?? 0),
            'proyekAktif' => count(array_filter($proyek, fn ($p) => ($p['status'] ?? '') !== 'selesai')),
        ],
        'profilDesa' => $desa ? [
            'nama' => $desa->nama_desa,
            'alamat' => $desa->alamat,
            'telepon' => $desa->no_hp,
            'email' => $desa->email,
            'whatsapp' => $nomorWa,
        ] : null,
    ]);
});

Route::get('/dokumen/apbdes-{tahun}.pdf', [TransparansiPdfController::class, 'apbdes'])->whereNumber('tahun');
Route::get('/dokumen/realisasi-{tahun}.pdf', [TransparansiPdfController::class, 'realisasi'])->whereNumber('tahun');

Route::get('/pengaduan', function (Request $request) {
    if (! $request->user()) {
        return redirect('/login');
    }

    return redirect($request->user()->isPegawai() ? '/dashboard/pegawai/pengaduan' : '/dashboard/warga?aduan=1');
});

// Lacak status surat (publik): nomor permohonan + 4 digit terakhir NIK.
Route::get('/lacak', function (Request $request) {
    $p = PengajuanSurat::with('surat')
        ->where('nomor', strtoupper(trim((string) $request->query('kode'))))
        ->first();
    $nik = (string) User::where('id_user', $p?->id_pemohon)->value('nik');

    // Pesan gagal sama untuk "nomor salah" dan "NIK salah", agar nomor tidak bisa ditebak.
    if (! $p || strlen($nik) < 4 || ! hash_equals(substr($nik, -4), (string) $request->query('nik'))) {
        return response()->json(['ditemukan' => false], 404);
    }

    return [
        'ditemukan' => true,
        'jenis' => $p->surat?->nama_surat ?? 'Surat',
        'tanggal' => $p->created_at->format('Y-m-d'),
        'status' => $p->status,
        'tahap' => [
            PengajuanSurat::DIAJUKAN => 1,
            PengajuanSurat::PERBAIKAN => 1,
            PengajuanSurat::DITOLAK => 1,
            PengajuanSurat::DIVERIFIKASI => 2,
            PengajuanSurat::TTD => 2,
            PengajuanSurat::TERBIT => 3,
        ][$p->status] ?? 1,
    ];
})->middleware('throttle:10,1');

Route::middleware('guest')->group(function () {
    Route::get('/login', fn () => Inertia::render('auth/login', [
        'loginCepat' => app()->isLocal(),
    ]))->name('login');
    Route::post('/login', [AuthController::class, 'login']);

    if (app()->isLocal()) {
        Route::post('/login-cepat/{idRole}', function (int $idRole) {
            $user = User::where('id_role', $idRole)->firstOrFail();

            auth()->login($user);
            request()->session()->regenerate();

            return redirect($user->dashboardUrl());
        })->whereIn('idRole', ['1', '2']);
    }

    Route::get('/register', fn () => Inertia::render('auth/register'));
    Route::post('/register', [AuthController::class, 'register']);
});

Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

Route::middleware('auth')->group(function () {
    Route::get('/dashboard', function () {
        return redirect(auth()->user()->dashboardUrl());
    })->name('dashboard');

    // Unduh surat terbit oleh warga pemilik surat (atau pegawai).
    Route::get('/surat/{kode}/unduh', [SuratTerbitController::class, 'unduhWarga']);

    // Profil: dipakai pegawai DAN warga, jadi harus di luar grup role.
    Route::get('/profile', [ProfileController::class, 'show']);
    Route::put('/profile', [ProfileController::class, 'update']);
    Route::put('/profile/password', [ProfileController::class, 'password']);
    Route::post('/profile/foto', [ProfileController::class, 'foto']);
    Route::delete('/profile', [ProfileController::class, 'destroy']);

    // Semua halaman pegawai dikelompokkan di sini.
    Route::middleware('role:pegawai')->prefix('dashboard/pegawai')->group(function () {
        Route::get('/', [PegawaiController::class, 'dashboard']);
        Route::post('/foto', [PegawaiController::class, 'updateFoto']);

        Route::get('/master-jenis-surat', [MasterJenisSuratController::class, 'index']);
        Route::get('/master-jenis-surat/tambah', [MasterJenisSuratController::class, 'create']);
        Route::post('/master-jenis-surat', [MasterJenisSuratController::class, 'store']);
        Route::get('/master-jenis-surat/{surat}', [MasterJenisSuratController::class, 'show']);
        Route::get('/master-jenis-surat/{surat}/edit', [MasterJenisSuratController::class, 'edit']);
        Route::put('/master-jenis-surat/{surat}', [MasterJenisSuratController::class, 'update']);
        Route::delete('/master-jenis-surat/{surat}', [MasterJenisSuratController::class, 'destroy']);

        // Pembuatan surat dari menu Master Jenis Surat (tab Pesanan Warga).
        Route::get('/master-jenis-surat/pesanan/{pengajuan}/buat-surat', [SuratTerbitController::class, 'buat']);
        Route::post('/master-jenis-surat/pesanan/{pengajuan}/buat-surat', [SuratTerbitController::class, 'simpan']);
        Route::get('/master-jenis-surat/pesanan/{pengajuan}/surat.pdf', [SuratTerbitController::class, 'pdf']);
        Route::post('/master-jenis-surat/pesanan/{pengajuan}/terbitkan', [SuratTerbitController::class, 'terbitkan']);

        Route::get('/wilayah-dusun', [WilayahDusunController::class, 'index']);
        Route::get('/wilayah-dusun/tambah', [WilayahDusunController::class, 'create']);
        Route::post('/wilayah-dusun', [WilayahDusunController::class, 'simpan']);
        Route::get('/wilayah-dusun/{id}', [WilayahDusunController::class, 'show'])->whereNumber('id');
        Route::get('/wilayah-dusun/{id}/edit', [WilayahDusunController::class, 'edit'])->whereNumber('id');
        Route::put('/wilayah-dusun/{id}', [WilayahDusunController::class, 'simpan'])->whereNumber('id');
        Route::delete('/wilayah-dusun/{id}', [WilayahDusunController::class, 'destroy'])->whereNumber('id');

        Route::get('/master-user', [MasterUserController::class, 'index']);
        Route::post('/master-user', [MasterUserController::class, 'store']);
        Route::put('/master-user/{user}', [MasterUserController::class, 'update']);
        Route::patch('/master-user/{user}/status', [MasterUserController::class, 'toggleStatus']);

        Route::get('/pengaduan', [PengaduanController::class, 'index']);
        Route::get('/pengaduan/{kode}/lampiran/{lampiranId}', [PengaduanController::class, 'lampiran']);
        Route::post('/pengaduan/{kode}/tanggapan', [PengaduanController::class, 'tanggapan']);
        Route::post('/pengaduan/{kode}/tolak', [PengaduanController::class, 'tolak']);
        Route::post('/pengaduan/{kode}/arsip', [PengaduanController::class, 'arsip']);
        Route::post('/pengaduan/{kode}/pulihkan', [PengaduanController::class, 'pulihkan']);

        Route::get('/manajemen-surat', [ManajemenSuratController::class, 'index']);
        Route::get('/manajemen-surat/{pengajuan}', [ManajemenSuratController::class, 'show']);
        Route::get('/manajemen-surat/{pengajuan}/lampiran/{lampiran}', [ManajemenSuratController::class, 'lampiran'])->whereNumber('lampiran');
        Route::patch('/manajemen-surat/{pengajuan}/lampiran/{lampiran}/periksa', [ManajemenSuratController::class, 'periksaLampiran'])->whereNumber('lampiran');
        Route::post('/manajemen-surat/{pengajuan}/verifikasi', [ManajemenSuratController::class, 'verifikasi']);
        Route::post('/manajemen-surat/{pengajuan}/perbaikan', [ManajemenSuratController::class, 'perbaikan']);
        Route::post('/manajemen-surat/{pengajuan}/tolak', [ManajemenSuratController::class, 'tolak']);

        // Pembuatan surat: isi data surat -> cetak PDF -> terbitkan.
        Route::get('/manajemen-surat/{pengajuan}/buat-surat', [SuratTerbitController::class, 'buat']);
        Route::post('/manajemen-surat/{pengajuan}/buat-surat', [SuratTerbitController::class, 'simpan']);
        Route::get('/manajemen-surat/{pengajuan}/surat.pdf', [SuratTerbitController::class, 'pdf']);
        Route::post('/manajemen-surat/{pengajuan}/terbitkan', [SuratTerbitController::class, 'terbitkan']);

        Route::prefix('proyek-audit')->group(function () {
            Route::get('/', [ProyekController::class, 'index']);
            Route::get('/tambah', [ProyekController::class, 'create']);
            Route::post('/', [ProyekController::class, 'store']);
            Route::get('/{id}', [ProyekController::class, 'show'])->whereNumber('id');
            Route::get('/{id}/ubah', [ProyekController::class, 'edit'])->whereNumber('id');
            Route::put('/{id}', [ProyekController::class, 'update'])->whereNumber('id');
            Route::delete('/{id}', [ProyekController::class, 'destroy'])->whereNumber('id');
            Route::patch('/{id}/status', [ProyekController::class, 'ubahStatus'])->whereNumber('id');
            Route::post('/{id}/dokumentasi', [ProyekController::class, 'tambahDokumentasi'])->whereNumber('id');
            Route::delete('/{id}/dokumentasi/{fotoId}', [ProyekController::class, 'hapusDokumentasi'])->whereNumber('id');
            Route::post('/{id}/rincian', [ProyekController::class, 'simpanRincian'])->whereNumber('id');
            Route::put('/{id}/rincian/{rincianId}', [ProyekController::class, 'simpanRincian'])->whereNumber('id');
            Route::delete('/{id}/rincian/{rincianId}', [ProyekController::class, 'hapusRincian'])->whereNumber('id');
            Route::post('/{id}/audit/{auditId}/tanggapan', [ProyekController::class, 'tanggapiAudit'])->whereNumber(['id', 'auditId']);
        });

        Route::get('/buku-kas', [BukuKasController::class, 'index']);
        Route::post('/buku-kas/anggaran', [BukuKasController::class, 'simpanAnggaran']);
        Route::post('/buku-kas/transaksi', [BukuKasController::class, 'store']);
        Route::put('/buku-kas/transaksi/{id}', [BukuKasController::class, 'update']);
        Route::delete('/buku-kas/transaksi/{id}', [BukuKasController::class, 'destroy']);

        Route::get('/profil-desa', [ProfilDesaController::class, 'index']);
        Route::put('/profil-desa', [ProfilDesaController::class, 'simpan']);

        Route::get('/faq', [FaqController::class, 'index']);
        Route::get('/faq/tambah', [FaqController::class, 'create']);
        Route::post('/faq', [FaqController::class, 'simpan']);
        Route::post('/faq/urutan', [FaqController::class, 'urutan']);
        Route::get('/faq/{id}/edit', [FaqController::class, 'edit'])->whereNumber('id');
        Route::put('/faq/{id}', [FaqController::class, 'simpan'])->whereNumber('id');
        Route::delete('/faq/{id}', [FaqController::class, 'destroy'])->whereNumber('id');
    });

    Route::middleware('role:warga')->group(function () {
        Route::get('/dashboard/warga', [WargaSuratController::class, 'index']);
        Route::post('/dashboard/warga/surat', [WargaSuratController::class, 'store']);

        // Laporan warga atas proyek fisik (muncul di tab Audit Warga pegawai).
        Route::post('/dashboard/warga/laporan', function (Request $request) {
            $isi = $request->validate([
                'project_id' => 'required|exists:proyek,id',
                'catatan' => 'required|string|max:500',
                'lokasi' => 'required|string|max:100',
                'foto' => 'required|image|max:2048',
            ]);

            DB::table('laporan_warga')->insert([
                'id_proyek' => $isi['project_id'],
                'id_user' => $request->user()->getKey(),
                'catatan' => $isi['catatan'],
                'lokasi' => $isi['lokasi'],
                'foto' => $request->file('foto')->store('laporan', 'public'),
            ]);

            return back();
        });

        Route::post('/dashboard/warga/pengaduan', function (Request $request) {
            $d = $request->validate([
                'kategori' => 'required|in:infrastruktur,pelayanan,pungli,lingkungan,bansos,lainnya',
                'subjek' => 'required|string|min:5|max:255',
                'uraian' => 'required|string|min:15',
                'kronologi' => 'nullable|string',
                'lokasi' => 'nullable|string|max:150',
                'tanggal' => 'nullable|date|before_or_equal:today',
                'anonim' => 'boolean',
                'bukti' => 'nullable|array|max:3',
                'bukti.*' => 'file|mimes:jpg,jpeg,png,webp,pdf|max:2048',
            ]);

            $isi = $d['uraian'];
            if (! empty($d['kronologi'])) {
                $isi .= "\n\nKronologi: ".$d['kronologi']
                    ."\nLokasi: ".($d['lokasi'] ?? '-')
                    ."\nTanggal kejadian: ".($d['tanggal'] ?? '-');
            }

            $lampiran = [];
            foreach ($request->file('bukti', []) as $file) {
                $ukuran = $file->getSize() ?: 0;
                $lampiran[] = [
                    'id' => 'b-'.Str::lower(Str::random(8)),
                    'nama' => $file->getClientOriginalName(),
                    'tipe' => str_starts_with((string) $file->getMimeType(), 'image/') ? 'foto' : 'dokumen',
                    'ukuran' => $ukuran >= 1048576
                        ? number_format($ukuran / 1048576, 1, ',', '.').' MB'
                        : max(1, (int) round($ukuran / 1024)).' KB',
                    'path' => $file->store('pengaduan-bukti', 'local'),
                ];
            }

            $p = \App\Models\Pengaduan::create([
                'user_id' => $request->user()->getKey(),
                'judul' => $d['subjek'],
                'kategori' => [
                    'pungli' => 'Dugaan Pungutan Liar',
                    'pelayanan' => 'Pelayanan Publik',
                    'infrastruktur' => 'Infrastruktur',
                ][$d['kategori']] ?? 'Lainnya',
                'isi' => $isi,
                'anonim' => $d['anonim'] ?? false,
                'lampiran' => $lampiran,
            ]);

            return back()->with('sukses', 'ADU-'.now()->year.'-'.str_pad($p->id, 4, '0', STR_PAD_LEFT));
        });
    });
});