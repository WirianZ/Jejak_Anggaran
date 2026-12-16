<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AuthController extends Controller
{
    public function showLogin()
    {
        return Inertia::render('auth/login', [
            'loginCepat' => app()->isLocal(),
        ]);
    }

    public function login(Request $request)
    {
        $data = $request->validate([
            'nik' => 'required',
            'password' => 'required',
        ]);

        if (Auth::attempt($data, $request->boolean('remember'))) {
            $user = $request->user();
            if ($user->status !== null && strtolower((string) $user->status) !== 'aktif') {
                Auth::logout();
                $request->session()->invalidate();
                $request->session()->regenerateToken();

                return back()->withErrors(['nik' => 'Akun Anda sedang dinonaktifkan. Hubungi perangkat desa.'])->onlyInput('nik');
            }

            $request->session()->regenerate();
            return redirect()->intended(route('dashboard'));
        }

        return back()->withErrors(['nik' => 'NIK atau password salah.'])->onlyInput('nik');
    }

    public function register(Request $request)
    {
        $data = $request->validate([
            'nik' => 'required|digits:16|unique:users,nik',
            'nama' => 'required|string|max:150',
            'nohp' => 'nullable|string|max:15',
            'password' => 'required|string|min:8',
        ]);

        $user = User::create([
            'id_role' => User::ROLE_WARGA, // role "User"
            'nik' => $data['nik'],
            'nama_lengkap' => $data['nama'],
            'no_hp' => $data['nohp'] ?? null,
            'password' => $data['password'],
            'status' => 'aktif',
        ]);

        Auth::login($user);
        $request->session()->regenerate();

        return redirect()->route('dashboard');
    } 

    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        return redirect('/');
    }
}