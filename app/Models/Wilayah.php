<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Wilayah extends Model
{
    protected $table = 'wilayah';
    protected $primaryKey = 'id_wilayah';
    public $timestamps = false;

    protected $fillable = [
        'nama_dusun', 'nama_kepala_dusun', 'no_hp_kepala_dusun', 'nik_kepala_dusun',
        'alamat', 'deskripsi', 'ketua_rw', 'ketua_rt',
        'rt', 'rw', 'jumlah_penduduk', 'jumlah_kk',
    ];
}