<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    // Nilai ini HARUS sama dengan id_role di tabel `roles` (1 = Warga, 2 = Pegawai Desa).
    public const ROLE_WARGA = 1;
    public const ROLE_PEGAWAI = 2;

    protected $table = 'users';
    protected $primaryKey = 'id_user';

    protected $fillable = [
        'id_role',
        'nik',
        'no_kk',
        'nama_lengkap',
        'email',
        'foto',
        'no_hp',
        'password',
        'jabatan',
        'status',
        'jenis_kelamin',
        'agama',
        'tempat_lahir',
        'tanggal_lahir',
        'alamat',
        'pekerjaan',
        'status_nikah',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'tanggal_lahir' => 'date',
            'password' => 'hashed',
        ];
    }

    public function role()
    {
        return $this->belongsTo(Role::class, 'id_role', 'id_role');
    }

    public function isPegawai(): bool
    {
        return $this->id_role === self::ROLE_PEGAWAI;
    }

    // URL foto profil (null bila belum ada). asset() mengikuti host/port yang sedang dipakai.
    public function fotoUrl(): ?string
    {
        return $this->foto ? asset('storage/'.$this->foto) : null;
    }

    public function dashboardUrl(): string
    {
        return $this->isPegawai() ? '/dashboard/pegawai' : '/dashboard/warga';
    }
}
