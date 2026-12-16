<?php

namespace App\Support;

use Illuminate\Support\Facades\DB;

class DataKas
{
    // [judul di landing, deskripsi, label, warna]
    private const SEKTOR = [
        'infrastruktur' => ['Pelaksanaan Pembangunan Desa', 'Jalan, jembatan, drainase, talud, dan penerangan desa.', 'Infrastruktur', '#2F80C6'],
        'ekonomi' => ['Pemberdayaan Masyarakat dan BUMDes', 'BUMDes, UMKM, pertanian, dan pasar desa.', 'Ekonomi Warga', '#F59E0B'],
        'administrasi' => ['Penyelenggaraan Pemerintahan Desa', 'Honor perangkat, perkantoran, dan operasional desa.', 'Administrasi', '#18324B'],
        'kesehatan' => ['Kesehatan dan Bantuan Sosial', 'Posyandu, fasilitas kesehatan, dan bantuan sosial warga.', 'Kesehatan & Sosial', '#14B8A6'],
    ];

    private const SUMBER = [
        'dana_desa' => ['Dana Desa (DD)', 'Transfer dari APBN untuk pembangunan dan pemberdayaan desa.', '#18324B'],
        'add' => ['Alokasi Dana Desa (ADD)', 'Bagian dana perimbangan kabupaten untuk desa.', '#2F80C6'],
        'bagi_hasil' => ['Bagi Hasil Pajak dan Retribusi', 'Bagian pajak dan retribusi daerah untuk desa.', '#F59E0B'],
        'pad' => ['Pendapatan Asli Desa', 'Hasil aset desa, wisata, dan usaha desa.', '#8B5CF6'],
        'bantuan' => ['Bantuan Keuangan', 'Bantuan dari pemerintah provinsi atau kabupaten.', '#14B8A6'],
        'lain' => ['Pendapatan Lain yang Sah', 'Hibah dan penerimaan sah lainnya.', '#64748B'],
    ];

    // Untuk Buku Kas pegawai
    public static function transaksi(): array
    {
        return DB::table('transaksi_kas')->orderBy('tanggal')->orderBy('id')->get()->map(function ($t) {
            $lampiran = array_map(fn ($l) => [
                'id' => $l['id'] ?? '',
                'nama' => $l['nama'] ?? 'lampiran',
                'tipe' => $l['tipe'] ?? 'dokumen',
                'ukuran' => $l['ukuran'] ?? '',
                'url' => ! empty($l['path']) ? asset('storage/'.$l['path']) : ($l['url'] ?? null),
            ], json_decode($t->lampiran ?: '[]', true) ?: []);

            return [
                'id' => $t->id,
                'tanggal' => $t->tanggal,
                'jenis' => $t->jenis,
                'nama' => $t->nama,
                'keterangan' => $t->keterangan ?? '',
                'kategori' => $t->kategori,
                'sektor' => $t->sektor,
                'sumber' => $t->sumber,
                'jumlah' => (int) $t->jumlah,
                'lampiran' => $lampiran,
                'ket_lampiran' => $t->ket_lampiran ?? '',
                'riwayat' => json_decode($t->riwayat ?: '[]', true) ?: [],
            ];
        })->all();
    }

    public static function daftarTahun(): array
    {
        $tahun = collect([now()->year])
            ->merge(DB::table('anggaran_kas')->distinct()->pluck('tahun'))
            ->merge(DB::table('transaksi_kas')->pluck('tanggal')->map(fn ($d) => (int) substr((string) $d, 0, 4)))
            ->filter(fn ($y) => $y >= 2000 && $y <= 2100)
            ->map(fn ($y) => (int) $y)
            ->unique()
            ->sortDesc()
            ->values()
            ->all();

        return $tahun;
    }

    public static function anggaran(): array
    {
        $hasil = [];
        foreach (DB::table('anggaran_kas')->get() as $r) {
            $hasil[$r->tahun][$r->tipe][$r->kunci] = (int) $r->jumlah;
        }

        return $hasil;
    }

    // Untuk landing page. null = belum ada data, landing memakai data contoh.
    public static function landing(): ?array
    {
        $tahun = DB::table('anggaran_kas')->max('tahun');
        if (! $tahun) {
            return null;
        }
        $alokasi = DB::table('anggaran_kas')->where('tahun', $tahun)->where('tipe', 'alokasi')->pluck('jumlah', 'kunci');
        $target = DB::table('anggaran_kas')->where('tahun', $tahun)->where('tipe', 'target')->pluck('jumlah', 'kunci');
        $pagu = (int) $target->sum();
        if ($pagu <= 0) {
            return null;
        }

        $trx = DB::table('transaksi_kas')->whereYear('tanggal', $tahun)->get();
        $keluar = $trx->where('jenis', 'pengeluaran');
        $masuk = $trx->where('jenis', 'pemasukan');

        $sectors = [];
        $allocations = [];
        $no = 0;
        foreach (self::SEKTOR as $id => [$judul, $desk, $tag, $warna]) {
            $no++;
            $budget = (int) ($alokasi[$id] ?? 0);
            $baris = $keluar->where('sektor', $id);
            $spent = (int) $baris->sum('jumlah');
            $sectors[] = [
                'id' => "bidang-$no", 'number' => $no, 'title' => $judul, 'description' => $desk,
                'tag' => $tag, 'color' => $warna, 'budget' => $budget, 'spent' => $spent,
                'progress' => $budget ? min(100, (int) round($spent / $budget * 100)) : 0,
                'subCount' => $baris->count(), 'detailUrl' => '/#transparansi-anggaran',
            ];
            if ($spent > 0) {
                $allocations[] = ['id' => $id, 'label' => $judul, 'amount' => $spent, 'color' => $warna];
            }
        }

        $sources = [];
        $no = 0;
        foreach (self::SUMBER as $id => [$judul, $desk, $warna]) {
            $no++;
            $sources[] = [
                'id' => "sumber-$no", 'number' => $no, 'title' => $judul, 'description' => $desk,
                'note' => 'Realisasi penerimaan sampai saat ini', 'color' => $warna,
                'amount' => (int) ($target[$id] ?? 0),
                'disbursed' => (int) $masuk->where('sumber', $id)->sum('jumlah'),
            ];
        }

        return [
            'meta' => [
                'year' => (int) $tahun,
                'termin' => 'Per '.now()->format('m/Y'),
                'apbdesPdfUrl' => '/dokumen/apbdes-'.$tahun.'.pdf',
                'terminPdfUrl' => '/dokumen/realisasi-'.$tahun.'.pdf',
            ],
            'pagu' => $pagu,
            'allocations' => $allocations,
            'sectors' => $sectors,
            'sources' => $sources,
            'cashbook' => $keluar->sortByDesc('tanggal')->take(8)->map(fn ($t) => [
                'id' => 'kas-'.$t->id, 'date' => $t->tanggal, 'voucher' => $t->id,
                'recipient' => $t->nama, 'amount' => (int) $t->jumlah, 'status' => 'cair',
            ])->values()->all(),
        ];
    }
}