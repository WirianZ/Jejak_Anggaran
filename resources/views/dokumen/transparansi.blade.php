<!doctype html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <title>{{ $jenis === 'apbdes' ? "APBDes {$tahun}" : "Realisasi APBDes {$tahun}" }}</title>
    <style>
        body { font-family: DejaVu Sans, sans-serif; font-size: 11px; color: #1e293b; margin: 28px; }
        .header { border-bottom: 2px solid #0f172a; padding-bottom: 10px; margin-bottom: 18px; }
        .header h1 { font-size: 16px; margin: 0 0 4px; color: #0f172a; }
        .header p { margin: 0; color: #475569; font-size: 10px; }
        .section { margin-top: 18px; }
        .section h2 { font-size: 12px; margin: 0 0 8px; color: #0f172a; border-left: 3px solid #2563eb; padding-left: 8px; }
        table { width: 100%; border-collapse: collapse; margin-top: 6px; }
        th, td { border: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; }
        th { background: #f1f5f9; font-size: 10px; text-transform: uppercase; color: #334155; }
        .num { text-align: right; white-space: nowrap; }
        .cards { width: 100%; border-collapse: separate; border-spacing: 8px 0; margin: 0 -8px; }
        .card { background: #f8fafc; border: 1px solid #e2e8f0; padding: 8px 10px; }
        .card .label { font-size: 9px; text-transform: uppercase; color: #64748b; }
        .card .val { font-size: 13px; font-weight: bold; color: #0f172a; margin-top: 3px; }
        .foot { margin-top: 24px; font-size: 9.5px; color: #64748b; text-align: right; }
    </style>
</head>
<body>
    @php
        $rp = fn ($n) => 'Rp '.number_format((int) $n, 0, ',', '.');
    @endphp

    <div class="header">
        <h1>{{ $jenis === 'apbdes' ? 'Ringkasan APBDes' : 'Laporan Realisasi APBDes' }} Tahun {{ $tahun }}</h1>
        <p>Pemerintah Desa {{ $desa['nama'] ?? '-' }}, Kecamatan {{ $desa['kecamatan'] ?? '-' }}, Kabupaten {{ $desa['kabupaten'] ?? '-' }}</p>
        <p>{{ $desa['alamat_kantor'] ?? '' }}</p>
    </div>

    <table class="cards">
        <tr>
            <td class="card">
                <div class="label">Total Pagu Pendapatan</div>
                <div class="val">{{ $rp($ringkas['pagu']) }}</div>
            </td>
            <td class="card">
                <div class="label">Pemasukan Tercatat</div>
                <div class="val">{{ $rp($ringkas['masuk']) }}</div>
            </td>
            <td class="card">
                <div class="label">Realisasi Belanja</div>
                <div class="val">{{ $rp($ringkas['keluar']) }}</div>
            </td>
            <td class="card">
                <div class="label">Sisa dari Pagu</div>
                <div class="val">{{ $rp($ringkas['sisa']) }}</div>
            </td>
        </tr>
    </table>

    <div class="section">
        <h2>Sumber Pendapatan Desa</h2>
        <table>
            <thead>
                <tr>
                    <th>Sumber Dana</th>
                    <th class="num">Target / Pagu</th>
                    <th class="num">Realisasi Masuk</th>
                </tr>
            </thead>
            <tbody>
                @foreach ($sumber as $s)
                    <tr>
                        <td>{{ $s['nama'] }}</td>
                        <td class="num">{{ $rp($s['target']) }}</td>
                        <td class="num">{{ $rp($s['realisasi']) }}</td>
                    </tr>
                @endforeach
            </tbody>
        </table>
    </div>

    <div class="section">
        <h2>Alokasi &amp; Realisasi Belanja per Sektor</h2>
        <table>
            <thead>
                <tr>
                    <th>Bidang / Sektor</th>
                    <th class="num">Alokasi</th>
                    <th class="num">Realisasi Belanja</th>
                    <th class="num">Sisa</th>
                </tr>
            </thead>
            <tbody>
                @foreach ($sektor as $s)
                    <tr>
                        <td>{{ $s['nama'] }}</td>
                        <td class="num">{{ $rp($s['pagu']) }}</td>
                        <td class="num">{{ $rp($s['realisasi']) }}</td>
                        <td class="num">{{ $rp(max(0, $s['pagu'] - $s['realisasi'])) }}</td>
                    </tr>
                @endforeach
            </tbody>
        </table>
    </div>

    @if ($jenis === 'realisasi' && count($transaksi) > 0)
        <div class="section">
            <h2>25 Transaksi Pengeluaran Terbaru</h2>
            <table>
                <thead>
                    <tr>
                        <th>Tanggal</th>
                        <th>Kode</th>
                        <th>Uraian</th>
                        <th class="num">Jumlah</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($transaksi as $t)
                        <tr>
                            <td>{{ $t->tanggal }}</td>
                            <td>{{ $t->id }}</td>
                            <td>{{ $t->nama }}</td>
                            <td class="num">{{ $rp($t->jumlah) }}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
    @endif

    <div class="foot">
        Dicetak otomatis dari PrajaHub pada {{ now()->locale('id')->translatedFormat('j F Y, H:i') }}.
    </div>
</body>
</html>
