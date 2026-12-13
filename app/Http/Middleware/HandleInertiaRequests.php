<?php

namespace App\Http\Middleware;

use App\Models\PengajuanSurat;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $user = $request->user();

        return [
            ...parent::share($request),
            'auth' => [
                'user' => $user ? [
                    'nama' => $user->nama_lengkap,
                    'id_role' => $user->id_role,
                    'foto' => $user->fotoUrl(),
                    'nik' => $user->nik,
                    'no_kk' => $user->no_kk,
                ] : null,
            ],
            
            // Hanya dihitung untuk pegawai; dipakai oleh EmployeeLayout (sidebar, header, notifikasi).
            'pegawai' => fn () => $user?->isPegawai() ? $this->dataPegawai($user) : null,
            'notifikasi' => fn () => $user?->isPegawai() ? $this->notifikasiPegawai() : [],
            // Lencana angka di menu Manajemen Surat: semua pengajuan yang masih menunggu verifikasi.
            'jumlahMenunggu' => fn () => $user?->isPegawai() ? PengajuanSurat::where('status', PengajuanSurat::DIAJUKAN)->count() : 0,
            'flash' => [
                'sukses' => fn () => $request->session()->get('sukses'),
                'galat' => fn () => $request->session()->get('galat'),
            ],
        ];
    }

    private function dataPegawai(User $user): array
    {
        return [
            'nama' => $user->nama_lengkap,
            'role' => $user->role?->nama ?? 'Pegawai',
            'email' => $user->email,
            'nik' => $user->nik,
            'no_hp' => $user->no_hp,
            'bergabung' => $user->created_at?->format('Y-m-d'),
            'jabatan' => $user->jabatan,
            'status' => $user->status,
            'foto' => $user->fotoUrl(),
        ];
    }

    /** Notifikasi = pengajuan terbaru yang masih menunggu verifikasi. Hilang sendiri setelah diproses. */
    private function notifikasiPegawai(): array
    {
        return PengajuanSurat::with(['pemohon', 'surat'])
            ->where('status', PengajuanSurat::DIAJUKAN)
            ->orderByDesc('created_at')
            ->limit(5)
            ->get()
            ->map(fn (PengajuanSurat $p) => [
                'id' => $p->id_pengajuan,
                'judul' => ($p->surat?->nama_surat ?? 'Surat').' dari '.($p->pemohon?->nama_lengkap ?? 'warga').' menunggu verifikasi',
                'waktu' => $p->created_at?->locale('id')->diffForHumans(),
                'dibaca' => false,
                'href' => '/dashboard/pegawai/manajemen-surat/'.$p->id_pengajuan,
            ])
            ->values()
            ->all();
    }
}