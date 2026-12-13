<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class ProfileController extends Controller
{
    public function show(Request $request)
    {
        $u = $request->user();

        return Inertia::render('profile/home', ['profil' => [
            ...$u->only('nik', 'no_kk', 'email', 'jenis_kelamin', 'agama', 'tempat_lahir', 'alamat', 'jabatan'),
            'nama' => $u->nama_lengkap,
            'nohp' => $u->no_hp,
            'tanggal_lahir' => $u->tanggal_lahir?->format('Y-m-d'),
            'foto' => $u->fotoUrl(),
        ]]);
    }

    public function update(Request $request)
    {
        $u = $request->user();
        $data = $request->validate([
            'nama' => ['required', 'string', 'max:100'],
            'nohp' => ['nullable', 'regex:/^\+?[0-9]{9,15}$/'],
            'email' => ['nullable', 'email', Rule::unique('users', 'email')->ignore($u->getKey(), 'id_user')],
            'no_kk' => ['nullable', 'digits:16'],
            'jenis_kelamin' => ['nullable', Rule::in(['Laki-laki', 'Perempuan'])],
            'agama' => ['nullable', Rule::in(['Islam', 'Kristen', 'Katolik', 'Hindu', 'Buddha', 'Konghucu'])],
            'tempat_lahir' => ['nullable', 'string', 'max:60'],
            'tanggal_lahir' => ['nullable', 'date', 'before_or_equal:today'],
            'alamat' => ['nullable', 'string', 'max:255'],
        ]);

        // NIK sengaja tidak diterima: hanya bisa diubah lewat data desa.
        $u->update([
            ...collect($data)->except('nama', 'nohp')->all(),
            'nama_lengkap' => $data['nama'],
            'no_hp' => $data['nohp'] ?? null,
        ]);

        return back();
    }

    public function password(Request $request)
    {
        $data = $request->validate([
            'password_lama' => ['required', 'current_password'],
            'password' => ['required', 'min:8', 'confirmed'],
        ]);
        $request->user()->update(['password' => $data['password']]);

        return back();
    }

    public function foto(Request $request)
    {
        $request->validate(['foto' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048']]);
        $u = $request->user();
        $lama = $u->foto;
        $u->update(['foto' => $request->file('foto')->store('foto-profil', 'public')]);
        if ($lama) {
            Storage::disk('public')->delete($lama);
        }

        return back();
    }
}
