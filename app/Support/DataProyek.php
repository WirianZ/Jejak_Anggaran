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
            'progress' => (int) $p->progres,
            'pagu' => (int) $p->anggaran,
            'absorbed' => (int) $p->terpakai,
            'contractor' => $p->kontraktor ?? '',
            'volume' => $p->volume ?? '',
            'location' => $p->lokasi,
            'startDate' => $p->mulai,
            'endDate' => $p->target,
            'lat' => (float) ($p->lat ?? 0),
            'lng' => (float) ($p->lng ?? 0),
            'description' => $p->deskripsi,
        ])->all();
    }

    // Foto dokumentasi resmi proyek + laporan foto warga untuk Radar Pembangunan (landing page).
    public static function fotoPublik(): array
    {
        $hasil = [];

        foreach (DB::table('proyek')->orderByDesc('id')->get(['id', 'lokasi', 'dokumentasi']) as $p) {
            foreach (self::decodeJson($p->dokumentasi ?? null) as $f) {
                $src = ! empty($f['path']) ? asset('storage/'.$f['path']) : ($f['url'] ?? null);
                if (! $src) {
                    continue;
                }
                $hasil[] = [
                    'id' => 'dok-'.$p->id.'-'.($f['id'] ?? count($hasil)),
                    'projectId' => (string) $p->id,
                    'title' => $f['keterangan'] ?? 'Dokumentasi proyek',
                    'user' => 'Tim Desa',
                    'location' => $p->lokasi ?? '',
                    'src' => $src,
                ];
            }
        }

        $laporan = DB::table('laporan_warga')
            ->join('users', 'users.id_user', '=', 'laporan_warga.id_user')
            ->orderByDesc('laporan_warga.id')
            ->select('laporan_warga.id', 'laporan_warga.id_proyek', 'laporan_warga.catatan', 'laporan_warga.lokasi', 'laporan_warga.foto', 'users.nama_lengkap')
            ->get();

        foreach ($laporan as $l) {
            if (empty($l->foto)) {
                continue;
            }
            $hasil[] = [
                'id' => 'lap-'.$l->id,
                'projectId' => (string) $l->id_proyek,
                'title' => $l->catatan,
                'user' => $l->nama_lengkap,
                'location' => $l->lokasi ?? '',
                'src' => asset('storage/'.$l->foto),
            ];
        }

        return $hasil;
    }

    // Untuk dashboard pegawai, beserta laporan warga dan seluruh data manajemen proyek.
    public static function pegawai(): array
    {
        $laporan = DB::table('laporan_warga')
            ->join('users', 'users.id_user', '=', 'laporan_warga.id_user')
            ->select('laporan_warga.*', 'users.nama_lengkap')
            ->orderByDesc('laporan_warga.id')
            ->get()
            ->groupBy('id_proyek');

        return DB::table('proyek')->orderByDesc('id')->get()->map(function ($p) use ($laporan) {
            $dokumentasi = array_map(fn ($f) => [
                'id' => $f['id'] ?? '',
                'nama' => $f['nama'] ?? 'foto.jpg',
                'url' => ! empty($f['path']) ? asset('storage/'.$f['path']) : ($f['url'] ?? null),
                'keterangan' => $f['keterangan'] ?? 'Dokumentasi proyek',
                'tanggal' => $f['tanggal'] ?? '',
            ], self::decodeJson($p->dokumentasi ?? null));

            $dokumen = array_map(fn ($d) => [
                'id' => $d['id'] ?? '',
                'nama' => $d['nama'] ?? 'dokumen',
                'ukuran' => (int) ($d['ukuran'] ?? 0),
                'url' => ! empty($d['path']) ? asset('storage/'.$d['path']) : ($d['url'] ?? null),
            ], self::decodeJson($p->dokumen ?? null));

            return [
                'id' => (string) $p->id,
                'nama' => $p->nama,
                'kategori' => $p->kategori,
                'deskripsi' => $p->deskripsi,
                'dusun' => $p->dusun,
                'lokasi' => $p->lokasi,
                'anggaran' => (int) $p->anggaran,
                'terpakai' => (int) $p->terpakai,
                'sumberDana' => $p->sumber_dana,
                'tahun' => (int) $p->tahun,
                'mulai' => $p->mulai,
                'target' => $p->target,
                'status' => $p->status,
                'progres' => (int) $p->progres,
                'kontraktor' => $p->kontraktor ?? '',
                'volume' => $p->volume ?? '',
                'lat' => (float) ($p->lat ?? 0),
                'lng' => (float) ($p->lng ?? 0),
                'foto' => ! empty($p->foto) ? asset('storage/'.$p->foto) : null,
                'dokumentasi' => $dokumentasi,
                'dokumen' => $dokumen,
                'rincian' => self::decodeJson($p->rincian ?? null),
                'riwayat' => self::decodeJson($p->riwayat ?? null),
                'audit' => ($laporan[$p->id] ?? collect())->map(fn ($l) => [
                    'id' => (string) $l->id,
                    'judul' => 'Laporan warga: '.$p->nama,
                    'pelapor' => ['nama' => $l->nama_lengkap, 'anonim' => false],
                    'tanggal' => substr((string) $l->created_at, 0, 10),
                    'isi' => $l->catatan,
                    'kategori' => 'Lainnya',
                    'lokasi' => $l->lokasi,
                    'lampiran' => ! empty($l->foto)
                        ? [['nama' => 'Foto lapangan', 'jenis' => 'foto', 'url' => asset('storage/'.$l->foto)]]
                        : [],
                    'status' => ! empty($l->status) ? $l->status : 'baru',
                    'tanggapan' => self::decodeJson($l->tanggapan ?? null),
                ])->values()->all(),
            ];
        })->all();
    }

    private static function decodeJson(?string $json): array
    {
        if (! is_string($json) || trim($json) === '') {
            return [];
        }

        $hasil = json_decode($json, true);

        return is_array($hasil) ? $hasil : [];
    }
}
