<?php

namespace App\Http\Controllers;

use App\Models\ProfilDesa;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\DB;

class TransparansiPdfController extends Controller
{
    private const SEKTOR = [
        'infrastruktur' => 'Pelaksanaan Pembangunan Desa',
        'ekonomi' => 'Pemberdayaan Masyarakat dan BUMDes',
        'administrasi' => 'Penyelenggaraan Pemerintahan Desa',
        'kesehatan' => 'Kesehatan dan Bantuan Sosial',
    ];

    private const SUMBER = [
        'dana_desa' => 'Dana Desa (DD)',
        'add' => 'Alokasi Dana Desa (ADD)',
        'bagi_hasil' => 'Bagi Hasil Pajak dan Retribusi',
        'pad' => 'Pendapatan Asli Desa',
        'bantuan' => 'Bantuan Keuangan',
        'lain' => 'Pendapatan Lain yang Sah',
    ];

    public function apbdes(int $tahun)
    {
        return $this->cetak($tahun, 'apbdes');
    }

    public function realisasi(int $tahun)
    {
        return $this->cetak($tahun, 'realisasi');
    }

    private function cetak(int $tahun, string $jenis)
    {
        $desa = ProfilDesa::untukSurat();
        $alokasi = DB::table('anggaran_kas')->where('tahun', $tahun)->where('tipe', 'alokasi')->pluck('jumlah', 'kunci');
        $target = DB::table('anggaran_kas')->where('tahun', $tahun)->where('tipe', 'target')->pluck('jumlah', 'kunci');
        $trx = DB::table('transaksi_kas')->whereYear('tanggal', $tahun)->orderBy('tanggal')->get();

        $masuk = $trx->where('jenis', 'pemasukan');
        $keluar = $trx->where('jenis', 'pengeluaran');

        $sektor = collect(self::SEKTOR)->map(fn ($label, $kunci) => [
            'nama' => $label,
            'pagu' => (int) ($alokasi[$kunci] ?? 0),
            'realisasi' => (int) $keluar->where('sektor', $kunci)->sum('jumlah'),
        ])->values()->all();

        $sumber = collect(self::SUMBER)->map(fn ($label, $kunci) => [
            'nama' => $label,
            'target' => (int) ($target[$kunci] ?? 0),
            'realisasi' => (int) $masuk->where('sumber', $kunci)->sum('jumlah'),
        ])->values()->all();

        $totalPagu = (int) $target->sum();
        $totalMasuk = (int) $masuk->sum('jumlah');
        $totalKeluar = (int) $keluar->sum('jumlah');

        $namaFile = ($jenis === 'apbdes' ? "APBDes-{$tahun}.pdf" : "Realisasi-APBDes-{$tahun}.pdf");

        return Pdf::loadView('dokumen.transparansi', [
            'jenis' => $jenis,
            'tahun' => $tahun,
            'desa' => $desa,
            'sektor' => $sektor,
            'sumber' => $sumber,
            'transaksi' => $keluar->sortByDesc('tanggal')->take(25)->values()->all(),
            'ringkas' => [
                'pagu' => $totalPagu,
                'masuk' => $totalMasuk,
                'keluar' => $totalKeluar,
                'sisa' => max(0, $totalPagu - $totalKeluar),
            ],
        ])->setPaper('a4', 'portrait')->stream($namaFile);
    }
}
