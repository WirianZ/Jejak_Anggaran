<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

// Tabel master_desa berisi satu baris: identitas desa ini.
class ProfilDesa extends Model
{
    protected $table = 'master_desa';

    protected $primaryKey = 'id_desa';

    public $timestamps = false;

    protected $fillable = [
        'nama_desa', 'kode_desa', 'alamat', 'kecamatan', 'kabupaten', 'provinsi', 'kode_pos', 'no_hp', 'email', 'website',
        'jam_operasional', 'kepala_nama', 'kepala_nik', 'jabatan_kepala', 'masa_jabatan', 'sekretaris',
        'sejarah', 'visi_misi', 'deskripsi', 'batas_utara', 'batas_timur', 'batas_selatan', 'batas_barat',
    ];

    public function perangkat(): HasMany
    {
        return $this->hasMany(PerangkatDesa::class, 'id_desa', 'id_desa')->orderBy('urutan')->orderBy('id_perangkat');
    }

    /**
     * Identitas desa untuk kop dan tanda tangan surat. Memakai data profil desa bila sudah diisi;
     * kolom yang kosong (atau profil belum dibuat) memakai nilai dari config/desa.php (.env).
     */
    public static function untukSurat(): array
    {
        $dasar = config('desa');
        $d = static::first();

        if (! $d) {
            return $dasar;
        }

        return array_merge($dasar, array_filter([
            'nama' => $d->nama_desa,
            'kecamatan' => $d->kecamatan,
            'kabupaten' => $d->kabupaten,
            'alamat_kantor' => $d->alamat,
            'kepala_desa' => $d->kepala_nama,
            'jabatan_penandatangan' => $d->jabatan_kepala,
        ], fn ($v) => filled($v)));
    }
}
