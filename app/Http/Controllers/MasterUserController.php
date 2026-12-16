<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class MasterUserController extends Controller
{
    private const PER_HALAMAN = 8;

    public function index(Request $request): Response
    {
        $kata = trim((string) $request->query('q', ''));
        $peran = $request->query('peran');
        $status = $request->query('status');
        $urut = $request->query('urut') === 'nama' ? 'nama' : 'tanggal';
        $arah = $request->query('arah') === 'asc' ? 'asc' : 'desc';

        $halaman = User::query()
            ->with('role')
            ->when($kata !== '', function ($query) use ($kata) {
                $query->where(function ($w) use ($kata) {
                    $w->where('nama_lengkap', 'like', "%{$kata}%")
                        ->orWhere('email', 'like', "%{$kata}%")
                        ->orWhere('nik', 'like', "%{$kata}%");
                });
            })
            ->when(in_array($peran, ['1', '2'], true), fn ($q) => $q->where('id_role', (int) $peran))
            ->when($status === 'aktif', fn ($q) => $q->where('status', 'aktif'))
            ->when($status === 'nonaktif', fn ($q) => $q->where(fn ($w) => $w->where('status', '!=', 'aktif')->orWhereNull('status')))
            ->when(
                $urut === 'nama',
                fn ($q) => $q->orderBy('nama_lengkap', $arah),
                fn ($q) => $q->orderBy('created_at', $arah)->orderBy('id_user', $arah),
            )
            ->paginate(self::PER_HALAMAN)
            ->withQueryString();

        // Angka kartu statistik dan tab: dihitung dari seluruh pengguna, tidak ikut terpengaruh pencarian/filter.
        $hitung = User::query()
            ->selectRaw('count(*) as total')
            ->selectRaw('sum(case when id_role = ? then 1 else 0 end) as warga', [User::ROLE_WARGA])
            ->selectRaw('sum(case when id_role = ? then 1 else 0 end) as pegawai', [User::ROLE_PEGAWAI])
            ->selectRaw("sum(case when status = 'aktif' then 1 else 0 end) as aktif")
            ->first();

        $total = (int) $hitung->total;
        $aktif = (int) $hitung->aktif;

        return Inertia::render('pegawai/master-user/index', [
            'pengguna' => $halaman->getCollection()->map(fn (User $u) => $this->ringkas($u))->values(),
            'paginasi' => [
                'halaman' => $halaman->currentPage(),
                'jumlahHalaman' => $halaman->lastPage(),
                'total' => $halaman->total(),
                'ukuran' => $halaman->perPage(),
            ],
            'filter' => [
                'q' => $kata,
                'peran' => in_array($peran, ['1', '2'], true) ? $peran : null,
                'status' => in_array($status, ['aktif', 'nonaktif'], true) ? $status : null,
                'urut' => $urut,
                'arah' => $arah,
            ],
            'statistik' => [
                'total' => $total,
                'warga' => (int) $hitung->warga,
                'pegawai' => (int) $hitung->pegawai,
                'aktif' => $aktif,
                'nonaktif' => $total - $aktif,
            ],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'nama' => ['required', 'string', 'max:150'],
            'nik' => ['required', 'digits:16', 'unique:users,nik'],
            'peran' => ['required', Rule::in(['warga', 'pegawai'])],
            'jabatan' => ['nullable', 'string', 'max:100'],
            'email' => ['nullable', 'email', 'max:150', 'unique:users,email'],
            'no_hp' => ['nullable', 'string', 'max:20'],
            'password' => ['required', 'string', 'min:8'],
        ], [
            'nik.digits' => 'NIK harus 16 digit.',
            'nik.unique' => 'NIK sudah terdaftar.',
            'email.unique' => 'Email sudah terdaftar.',
            'password.min' => 'Password minimal 8 karakter.',
        ]);

        User::create([
            'id_role' => $data['peran'] === 'pegawai' ? User::ROLE_PEGAWAI : User::ROLE_WARGA,
            'nama_lengkap' => trim($data['nama']),
            'nik' => $data['nik'],
            'jabatan' => $data['peran'] === 'pegawai' ? ($data['jabatan'] ?: null) : null,
            'email' => $data['email'] ?: null,
            'no_hp' => $data['no_hp'] ?: null,
            'password' => $data['password'],
            'status' => 'aktif',
        ]);

        return back()->with('sukses', 'Akun pengguna berhasil ditambahkan.');
    }

    public function update(Request $request, User $user): RedirectResponse
    {
        $data = $request->validate([
            'nama' => ['required', 'string', 'max:150'],
            'email' => ['nullable', 'email', 'max:150', Rule::unique('users', 'email')->ignore($user->getKey(), 'id_user')],
            'no_hp' => ['nullable', 'string', 'max:20'],
            'jabatan' => ['nullable', 'string', 'max:100'],
            'status' => ['required', Rule::in(['aktif', 'nonaktif'])],
        ], [
            'email.unique' => 'Email sudah digunakan akun lain.',
        ]);

        if ((int) $user->getKey() === (int) $request->user()->getKey() && $data['status'] !== 'aktif') {
            return back()->with('galat', 'Anda tidak dapat menonaktifkan akun Anda sendiri.');
        }

        $user->update([
            'nama_lengkap' => trim($data['nama']),
            'email' => $data['email'] ?: null,
            'no_hp' => $data['no_hp'] ?: null,
            'jabatan' => $user->isPegawai() ? ($data['jabatan'] ?: null) : null,
            'status' => $data['status'],
        ]);

        return back()->with('sukses', 'Data akun berhasil diperbarui.');
    }

    public function toggleStatus(Request $request, User $user): RedirectResponse
    {
        if ((int) $user->getKey() === (int) $request->user()->getKey()) {
            return back()->with('galat', 'Anda tidak dapat menonaktifkan akun Anda sendiri.');
        }

        $statusBaru = $user->status === 'aktif' ? 'nonaktif' : 'aktif';
        $user->update(['status' => $statusBaru]);

        return back()->with('sukses', $statusBaru === 'aktif' ? 'Akun diaktifkan kembali.' : 'Akun dinonaktifkan.');
    }

    private function ringkas(User $u): array
    {
        return [
            'id' => $u->id_user,
            'nama' => $u->nama_lengkap,
            'nik' => $u->nik,
            'email' => $u->email,
            'foto' => $u->fotoUrl(),
            'peran' => $u->id_role === User::ROLE_PEGAWAI ? 'pegawai' : 'warga',
            'jabatan' => $u->jabatan,
            'aktif' => $u->status === 'aktif',
            'terdaftar' => $u->created_at?->format('Y-m-d'),
            'terdaftarRelatif' => $u->created_at?->locale('id')->diffForHumans(),
            'detail' => [
                'no_kk' => $u->no_kk,
                'no_hp' => $u->no_hp,
                'jenis_kelamin' => $u->jenis_kelamin,
                'tempat_lahir' => $u->tempat_lahir,
                'tanggal_lahir' => $u->tanggal_lahir?->format('Y-m-d'),
                'agama' => $u->agama,
                'pekerjaan' => $u->pekerjaan,
                'status_nikah' => $u->status_nikah,
                'alamat' => $u->alamat,
            ],
        ];
    }
}
