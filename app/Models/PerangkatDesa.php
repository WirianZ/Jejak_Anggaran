<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PerangkatDesa extends Model
{
    protected $table = 'perangkat_desa';

    protected $primaryKey = 'id_perangkat';

    public $timestamps = false;

    protected $fillable = ['id_desa', 'nama', 'jabatan', 'urutan'];
}
