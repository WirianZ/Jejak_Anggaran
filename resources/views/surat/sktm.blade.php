@extends('surat.layout', ['judul' => 'Surat Keterangan Tidak Mampu'])

@section('isi')
    @php
        $isi = fn ($n) => filled($n) ? $n : '-';
        $penghasilan = $data['penghasilan_bulanan'] ?? null;
        $penghasilan = is_numeric($penghasilan) ? 'Rp '.number_format((float) $penghasilan, 0, ',', '.') : $isi($penghasilan);
    @endphp

    <div class="judul">Surat Keterangan Tidak Mampu</div>
    <div class="nomor">Nomor: {{ $nomor }}</div>

    <p>Yang bertanda tangan di bawah ini, {{ $ttd['jabatan'] }} Desa {{ $desa['nama'] }}, Kecamatan {{ $desa['kecamatan'] }}, Kabupaten {{ $desa['kabupaten'] }}, menerangkan bahwa:</p>

    @include('surat._identitas', ['pekerjaan' => $data['pekerjaan'] ?? null])

    <table class="data">
        <tr><td class="label">Penghasilan per Bulan</td><td class="titik">:</td><td>{{ $penghasilan }}</td></tr>
        <tr><td class="label">Jumlah Tanggungan</td><td class="titik">:</td><td>{{ $isi($data['jumlah_tanggungan'] ?? null) }}{{ filled($data['jumlah_tanggungan'] ?? null) ? ' orang' : '' }}</td></tr>
    </table>

    <p>
        Berdasarkan keterangan yang bersangkutan dan data yang ada pada kami, orang tersebut di atas benar warga Desa {{ $desa['nama'] }}
        dan tergolong keluarga yang kurang mampu secara ekonomi.
    </p>

    <p>Surat keterangan ini diberikan untuk keperluan {{ $isi($keperluan) }}.</p>

    <p>Demikian surat keterangan ini dibuat dengan sebenarnya untuk dipergunakan sebagaimana mestinya.</p>

    @include('surat._ttd')
@endsection
