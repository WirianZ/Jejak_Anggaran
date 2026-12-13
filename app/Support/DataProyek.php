<?php

namespace App\Support;

use Illuminate\Support\Facades\DB;

class DataProyek
{
    // Untuk landing page dan dashboard warga
    public static function publik(): array
    {
        return DB::table('proyek')->orderByDesc('id')->get()->map(fn ($p) => [
            'id' => (string) $p->id,
            'name' => $p->nama,
            'category' => $p->kategori,
            'status' => $p->status === 'selesai' ? 'selesai' : 'berjalan',
            'progress' => $p->progres,
            'pagu' => (int) $p->anggaran,
            'absorbed' => (int) $p->terpakai,
            'contractor' => $p->kontraktor,
            'volume' => $p->volume,
            'location' => $p->lokasi,
            'startDate' => $p->mulai,
            'endDate' => $p->target,
            'lat' => (float) $p->lat,
            'lng' => (float) $p->lng,
            'description' => $p->deskripsi,
        ])->all();
    }

    // Untuk dashboard pegawai, beserta laporan warga
    public static function pegawai(): array
    {
        $laporan = DB::table('laporan_warga')
            ->join('users', 'users.id_user', '=', 'laporan_warga.id_user')
            ->select('laporan_warga.*', 'users.nama_lengkap')
            ->get()->groupBy('id_proyek');

        return DB::table('proyek')->orderByDesc('id')->get()->map(fn ($p) => [
            'id' => (string) $p->id,
            'nama' => $p->nama, 'kategori' => $p->kategori, 'deskripsi' => $p->deskripsi,
            'dusun' => $p->dusun, 'lokasi' => $p->lokasi,
            'anggaran' => (int) $p->anggaran, 'terpakai' => (int) $p->terpakai,
            'sumberDana' => $p->sumber_dana, 'tahun' => $p->tahun,
            'mulai' => $p->mulai, 'target' => $p->target,
            'status' => $p->status, 'progres' => $p->progres, 'foto' => null,
            'dokumentasi' => [], 'dokumen' => [], 'rincian' => [], 'riwayat' => [],
            'audit' => ($laporan[$p->id] ?? collect())->map(fn ($l) => [
                'id' => (string) $l->id,
                'judul' => 'Laporan warga: '.$p->nama,
                'pelapor' => ['nama' => $l->nama_lengkap, 'anonim' => false],
                'tanggal' => substr($l->created_at, 0, 10),
                'isi' => $l->catatan,
                'kategori' => 'Lainnya',
                'lokasi' => $l->lokasi,
                'lampiran' => [['nama' => 'Foto lapangan', 'jenis' => 'foto', 'url' => asset('storage/'.$l->foto)]],
                'status' => $l->status,
                'tanggapan' => [],
            ])->values()->all(),
        ])->all();
    }
}