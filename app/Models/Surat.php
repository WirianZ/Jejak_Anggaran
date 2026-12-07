<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/** Katalog jenis surat (tabel `surat`): Domisili, Usaha, SKTM, dst. */
class Surat extends Model
{
    protected $table = 'surat';
    protected $primaryKey = 'id_surat';
    public $timestamps = false;
}
