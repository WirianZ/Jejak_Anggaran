<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ManajemenSuratController;
use App\Http\Controllers\PegawaiController;
use App\Http\Controllers\SuratTerbitController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\Pegawai\PengaduanController;

Route::get('/', function () {
    return Inertia::render('landing/home');
});

Route::middleware('guest')->group(function () {
    Route::get('/login', fn () => Inertia::render('auth/login'))->name('login');
    Route::post('/login', [AuthController::class, 'login']);
    Route::get('/register', fn () => Inertia::render('auth/register'));
    Route::post('/register', [AuthController::class, 'register']);
});

Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

Route::middleware('auth')->group(function () {
    Route::get('/dashboard', function () {
        return redirect(auth()->user()->dashboardUrl());
    })->name('dashboard');

    // Semua halaman pegawai dikelompokkan di sini.
    Route::middleware('role:pegawai')->prefix('dashboard/pegawai')->group(function () {
        Route::get('/', [PegawaiController::class, 'dashboard']);
        Route::post('/foto', [PegawaiController::class, 'updateFoto']);

        Route::get('/pengaduan', fn () => Inertia::render('dashboard/pengaduan'));
        Route::get('/pengaduan', [PengaduanController::class, 'index']);
        Route::post('/pengaduan/{kode}/tanggapan', [PengaduanController::class, 'tanggapan']);
        Route::post('/pengaduan/{kode}/tolak', [PengaduanController::class, 'tolak']);
        Route::post('/pengaduan/{kode}/arsip', [PengaduanController::class, 'arsip']);
        Route::post('/pengaduan/{kode}/pulihkan', [PengaduanController::class, 'pulihkan']);

        Route::get('/manajemen-surat', [ManajemenSuratController::class, 'index']);
        Route::get('/manajemen-surat/{pengajuan}', [ManajemenSuratController::class, 'show']);
        Route::post('/manajemen-surat/{pengajuan}/verifikasi', [ManajemenSuratController::class, 'verifikasi']);
        Route::post('/manajemen-surat/{pengajuan}/perbaikan', [ManajemenSuratController::class, 'perbaikan']);
        Route::post('/manajemen-surat/{pengajuan}/tolak', [ManajemenSuratController::class, 'tolak']);

        // Pembuatan surat: isi data surat -> cetak PDF -> terbitkan.
        Route::get('/manajemen-surat/{pengajuan}/buat-surat', [SuratTerbitController::class, 'buat']);
        Route::post('/manajemen-surat/{pengajuan}/buat-surat', [SuratTerbitController::class, 'simpan']);
        Route::get('/manajemen-surat/{pengajuan}/surat.pdf', [SuratTerbitController::class, 'pdf']);
        Route::post('/manajemen-surat/{pengajuan}/terbitkan', [SuratTerbitController::class, 'terbitkan']);

       Route::prefix('proyek-audit')->group(function () {
    Route::get('/', fn () => Inertia::render('pegawai/proyek/index'));
    Route::get('/tambah', fn () => Inertia::render('pegawai/proyek/buat'));
    Route::get('/{id}', fn ($id) => Inertia::render('pegawai/proyek/detail', ['id' => $id]));
    Route::get('/{id}/ubah', fn ($id) => Inertia::render('pegawai/proyek/buat', ['id' => $id]));
});
        Route::get('/buku-kas', fn () => Inertia::render('dashboard/bukukas'));

    });

    Route::get('/dashboard/warga', function () {
        return Inertia::render('dashboard/warga', [
            'user' => [
                'nama_lengkap' => auth()->user()->nama_lengkap,
                'role' => auth()->user()->role->nama,
            ],
        ]);
    })->middleware('role:warga');

    Route::get('/profile', fn () => Inertia::render('profile/home'));
});