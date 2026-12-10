<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/** Katalog jenis surat (tabel `surat`): Domisili, Usaha, SKTM, dst. */
class Surat extends Model
{
    protected $table = 'surat';
    protected $primaryKey = 'id_surat';
    public $timestamps = false;
    protected $fillable = ['nama_surat', 'deskripsi', 'persyaratan', 'aktif', 'isian'];

    protected function casts(): array
    {
        return ['aktif' => 'boolean', 'isian' => 'array'];
    }

    public function pengajuan(): HasMany
    {
        return $this->hasMany(PengajuanSurat::class, 'id_surat', 'id_surat');
    }
}