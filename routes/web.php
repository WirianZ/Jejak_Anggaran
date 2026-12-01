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
Route::get('/login', fn () => Inertia::render('auth/login'));
Route::get('/register', fn () => Inertia::render('auth/register'));
Route::get('/dashboard', fn () => Inertia::render('dashboard/home'));
Route::get('/profile', fn () => Inertia::render('profile/home'));