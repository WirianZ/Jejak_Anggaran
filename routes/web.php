<?php

use App\Http\Controllers\AuthController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('landing/home');
});

Route::get('/login', [AuthController::class, 'showLogin'])->name('login')->middleware('guest');
Route::post('/login', [AuthController::class, 'login'])->middleware('guest');
Route::post('/register', [AuthController::class, 'register'])->middleware('guest');
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

// dashboard berdasarkan role.
Route::middleware('auth')->group(function () {
    Route::get('/dashboard', function () {
        return redirect(auth()->user()->dashboardUrl());
    })->name('dashboard');

    Route::get('/dashboard/pegawai', function () {
        return Inertia::render('dashboard/pegawai', [
            'user' => [
                'nama_lengkap' => auth()->user()->nama_lengkap,
                'role' => auth()->user()->role->nama,
            ],
        ]);
    })->middleware('role:pegawai');

    Route::get('/dashboard/warga', function () {
        return Inertia::render('dashboard/warga', [
            'user' => [
                'nama_lengkap' => auth()->user()->nama_lengkap,
                'role' => auth()->user()->role->nama,
            ],
        ]);
    })->middleware('role:warga');
});