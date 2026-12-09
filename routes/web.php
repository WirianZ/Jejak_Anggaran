<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ManajemenSuratController;
use App\Http\Controllers\MasterUserController;
use App\Http\Controllers\PegawaiController;
use App\Http\Controllers\SuratTerbitController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\MasterJenisSuratController;
use App\Http\Controllers\WilayahDusunController;
use App\Http\Controllers\ProfilDesaController;
use App\Http\Controllers\FaqController;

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
        
        Route::get('/master-jenis-surat', [MasterJenisSuratController::class, 'index']);
        Route::get('/master-jenis-surat/tambah', [MasterJenisSuratController::class, 'create']);
        Route::post('/master-jenis-surat', [MasterJenisSuratController::class, 'store']);
        Route::get('/master-jenis-surat/{surat}', [MasterJenisSuratController::class, 'show']);
        Route::get('/master-jenis-surat/{surat}/edit', [MasterJenisSuratController::class, 'edit']);
        Route::put('/master-jenis-surat/{surat}', [MasterJenisSuratController::class, 'update']);
        Route::delete('/master-jenis-surat/{surat}', [MasterJenisSuratController::class, 'destroy']);

        Route::get('/wilayah-dusun', [WilayahDusunController::class, 'index']);
        Route::get('/wilayah-dusun/tambah', [WilayahDusunController::class, 'create']);
        Route::post('/wilayah-dusun', [WilayahDusunController::class, 'simpan']);
        Route::get('/wilayah-dusun/{id}', [WilayahDusunController::class, 'show'])->whereNumber('id');
        Route::get('/wilayah-dusun/{id}/edit', [WilayahDusunController::class, 'edit'])->whereNumber('id');
        Route::put('/wilayah-dusun/{id}', [WilayahDusunController::class, 'simpan'])->whereNumber('id');

        Route::get('/master-user', [MasterUserController::class, 'index']);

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
    
        Route::get('/profil-desa', [ProfilDesaController::class, 'index']);
        Route::put('/profil-desa', [ProfilDesaController::class, 'simpan']);

        Route::get('/faq', [FaqController::class, 'index']);
        Route::get('/faq/tambah', [FaqController::class, 'create']);
        Route::post('/faq', [FaqController::class, 'simpan']);
        Route::get('/faq/{id}/edit', [FaqController::class, 'edit'])->whereNumber('id');
        Route::put('/faq/{id}', [FaqController::class, 'simpan'])->whereNumber('id');
        Route::delete('/faq/{id}', [FaqController::class, 'destroy'])->whereNumber('id');
        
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