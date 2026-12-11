<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class PengajuanSurat extends Model
{
    public const DIAJUKAN = 'diajukan';
    public const DIVERIFIKASI = 'diverifikasi';
    public const PERBAIKAN = 'perbaikan';
    public const DITOLAK = 'ditolak';
    public const TTD = 'ttd';
    public const TERBIT = 'terbit';

    public const SEMUA_STATUS = [
        self::DIAJUKAN, self::DIVERIFIKASI, self::PERBAIKAN, self::DITOLAK, self::TTD, self::TERBIT,
    ];

    /**
     * Tindakan pegawai: nama aksi => status asal yang diizinkan dan status tujuan.
     * Satu-satunya tempat aturan perpindahan status didefinisikan.
     */
    public const AKSI = [
        'verifikasi' => ['dari' => [self::DIAJUKAN], 'ke' => self::DIVERIFIKASI],
        'perbaikan' => ['dari' => [self::DIAJUKAN, self::DIVERIFIKASI], 'ke' => self::PERBAIKAN],
        'tolak' => ['dari' => [self::DIAJUKAN, self::DIVERIFIKASI, self::PERBAIKAN], 'ke' => self::DITOLAK],
    ];

    protected $table = 'pengajuan_surat';
    protected $primaryKey = 'id_pengajuan';

    protected $fillable = [
        'nomor', 'id_surat', 'id_pemohon', 'id_pegawai', 'keperluan', 'data', 'status', 'catatan_pegawai',
    ];

    protected function casts(): array
    {
        return ['data' => 'array'];
    }

    public function surat(): BelongsTo
    {
        return $this->belongsTo(Surat::class, 'id_surat', 'id_surat');
    }

    public function pemohon(): BelongsTo
    {
        return $this->belongsTo(User::class, 'id_pemohon', 'id_user');
    }

    public function pegawai(): BelongsTo
    {
        return $this->belongsTo(User::class, 'id_pegawai', 'id_user');
    }

    public function lampiran(): HasMany
    {
        return $this->hasMany(LampiranSurat::class, 'id_pengajuan', 'id_pengajuan');
    }

    public function suratTerbit(): HasOne
    {
        return $this->hasOne(SuratTerbit::class, 'id_pengajuan', 'id_pengajuan');
    }

    public function riwayat(): HasMany
    {
        return $this->hasMany(RiwayatStatus::class, 'id_pengajuan', 'id_pengajuan')
            ->orderByDesc('created_at')
            ->orderByDesc('id_riwayat');
    }

    /** Nama aksi yang boleh dilakukan pegawai pada status sekarang. */
    public function aksiTersedia(): array
    {
        return array_keys(array_filter(
            self::AKSI,
            fn (array $a) => in_array($this->status, $a['dari'], true),
        ));
    }

    /** Bentuk ringkas untuk tabel (dashboard dan daftar). Muat relasi surat & pemohon lebih dulu. */
    public function ringkas(): array
    {
        return [
            'id' => $this->id_pengajuan,
            'nomor' => $this->nomor,
            'pemohon' => $this->pemohon?->nama_lengkap ?? '—',
            'jenis' => $this->surat?->nama_surat ?? '—',
            'tanggal' => $this->created_at?->format('Y-m-d') ?? '',
            'status' => $this->status,
        ];
    }
}
