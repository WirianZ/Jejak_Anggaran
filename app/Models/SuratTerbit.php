<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/** Data surat resmi (nomor, tanggal, penandatangan) untuk satu pengajuan. PDF dibuat saat diminta. */
class SuratTerbit extends Model
{
    protected $table = 'surat_terbit';
    protected $primaryKey = 'id_terbit';

    protected $fillable = [
        'id_pengajuan', 'nomor_surat', 'tanggal_surat',
        'penandatangan_nama', 'penandatangan_jabatan', 'id_pembuat', 'diterbitkan_at',
    ];

    protected function casts(): array
    {
        return ['tanggal_surat' => 'date', 'diterbitkan_at' => 'datetime'];
    }
}
