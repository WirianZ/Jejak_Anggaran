<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    public const ROLE_ADMIN = 1;
    public const ROLE_WARGA = 2;
    public const ROLE_PEGAWAI = 3;

    protected $table = 'users';
    protected $primaryKey = 'id_user';

    protected $fillable = [
        'id_role',
        'nik',
        'no_kk',
        'nama_lengkap',
        'no_hp',
        'password',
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
        return in_array($this->id_role, [self::ROLE_ADMIN, self::ROLE_PEGAWAI]);
    }

    public function dashboardUrl(): string
    {
        return $this->isPegawai() ? '/dashboard/pegawai' : '/dashboard/warga';
    }
    
}