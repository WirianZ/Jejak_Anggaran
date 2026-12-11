@extends('surat.layout', ['judul' => 'Surat Pengantar Nikah'])

@section('isi')
    @php
        $isi = fn ($n) => filled($n) ? $n : '-';
        $tgl = function ($v) {
            if (! filled($v)) {
                return '';
            }
            try {
                return \Illuminate\Support\Carbon::parse($v)->locale('id')->translatedFormat('j F Y');
            } catch (\Throwable) {
                return (string) $v;
            }
        };
        $ttlCalon = trim(($data['tempat_lahir_calon'] ?? '').', '.$tgl($data['tanggal_lahir_calon'] ?? null), ' ,');
    @endphp

    <div class="judul">Surat Pengantar Nikah</div>
    <div class="nomor">Nomor: {{ $nomor }}</div>

    <p>Yang bertanda tangan di bawah ini, {{ $ttd['jabatan'] }} Desa {{ $desa['nama'] }}, Kecamatan {{ $desa['kecamatan'] }}, Kabupaten {{ $desa['kabupaten'] }}, menerangkan bahwa:</p>

    @include('surat._identitas')

    <table class="data">
        <tr><td class="label">Nama Ayah</td><td class="titik">:</td><td>{{ $isi($data['nama_ayah'] ?? null) }}</td></tr>
        <tr><td class="label">Nama Ibu</td><td class="titik">:</td><td>{{ $isi($data['nama_ibu'] ?? null) }}</td></tr>
    </table>

    <p>
        Orang tersebut di atas benar warga Desa {{ $desa['nama'] }} dengan status {{ $isi($data['status_pemohon'] ?? null) }}
        dan bermaksud melangsungkan pernikahan dengan calon pasangan:
    </p>

    <table class="data">
        <tr><td class="label">Nama</td><td class="titik">:</td><td>{{ $isi($data['nama_calon'] ?? null) }}</td></tr>
        <tr><td class="label">Tempat/Tanggal Lahir</td><td class="titik">:</td><td>{{ $isi($ttlCalon) }}</td></tr>
        <tr><td class="label">Alamat</td><td class="titik">:</td><td>{{ $isi($data['alamat_calon'] ?? null) }}</td></tr>
    </table>

    <p>Surat pengantar ini dibuat untuk keperluan {{ $isi($keperluan) }}, sebagai kelengkapan persyaratan pendaftaran pernikahan.</p>

    <p>Demikian surat pengantar ini dibuat dengan sebenarnya untuk dipergunakan sebagaimana mestinya.</p>

    @include('surat._ttd')
@endsection
