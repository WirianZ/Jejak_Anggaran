<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class LampiranSurat extends Model
{
    protected $table = 'lampiran_surat';
    protected $primaryKey = 'id_lampiran';

    protected $fillable = ['id_pengajuan', 'jenis', 'nama_asli', 'path', 'terverifikasi'];

    protected function casts(): array
    {
        return ['terverifikasi' => 'boolean'];
    }
}
