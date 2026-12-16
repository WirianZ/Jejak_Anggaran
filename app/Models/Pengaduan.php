<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Pengaduan extends Model
{
    public const TRANSISI = [
        'baru' => ['diselidiki', 'diproses', 'menunggu_info'],
        'diselidiki' => ['diproses', 'menunggu_info'],
        'diproses' => ['menunggu_info', 'selesai'],
        'menunggu_info' => ['diselidiki', 'diproses'],
        'selesai' => [],
        'ditolak' => [],
    ];

    public const BISA_TOLAK = ['diselidiki', 'menunggu_info'];

    public const BISA_ARSIP = ['selesai', 'ditolak'];

    public const ALASAN_TOLAK = [
        'Tidak ditemukan bukti yang cukup',
        'Di luar kewenangan pemerintah desa',
        'Laporan duplikat',
        'Informasi tambahan tidak dipenuhi pelapor',
        'Fakta di lapangan tidak sesuai laporan',
        'Lainnya',
    ];

    protected $fillable = [
        'user_id',
        'judul',
        'kategori',
        'isi',
        'status',
        'diarsipkan',
        'ditangani_oleh',
        'tanggapan',
        'lampiran',
        'komunikasi',
        'riwayat',
        'penolakan',
        'anonim',
    ];

    protected $casts = [
        'anonim' => 'boolean',
        'diarsipkan' => 'boolean',
        'lampiran' => 'array',
        'komunikasi' => 'array',
        'riwayat' => 'array',
        'penolakan' => 'array',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id', 'id_user');
    }

    public function statusAman(): string
    {
        return array_key_exists((string) $this->status, self::TRANSISI) ? (string) $this->status : 'baru';
    }
}