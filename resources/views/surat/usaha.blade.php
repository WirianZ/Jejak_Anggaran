@extends('surat.layout', ['judul' => 'Surat Keterangan Usaha'])

@section('isi')
    @php
        $isi = fn ($n) => filled($n) ? $n : '-';
    @endphp

    <div class="judul">Surat Keterangan Usaha</div>
    <div class="nomor">Nomor: {{ $nomor }}</div>

    <p>Yang bertanda tangan di bawah ini, {{ $ttd['jabatan'] }} Desa {{ $desa['nama'] }}, Kecamatan {{ $desa['kecamatan'] }}, Kabupaten {{ $desa['kabupaten'] }}, menerangkan bahwa:</p>

    @include('surat._identitas')

    <p>
        Orang tersebut di atas benar warga Desa {{ $desa['nama'] }} dan benar memiliki usaha dengan keterangan sebagai berikut:
    </p>

    <table class="data">
        <tr><td class="label">Nama Usaha</td><td class="titik">:</td><td>{{ $isi($data['nama_usaha'] ?? null) }}</td></tr>
        <tr><td class="label">Jenis Usaha</td><td class="titik">:</td><td>{{ $isi($data['jenis_usaha'] ?? null) }}</td></tr>
        <tr><td class="label">Alamat Usaha</td><td class="titik">:</td><td>{{ $isi($data['alamat_usaha'] ?? null) }}</td></tr>
        <tr><td class="label">Lama Usaha</td><td class="titik">:</td><td>{{ $isi($data['lama_usaha'] ?? null) }}</td></tr>
    </table>

    <p>Usaha tersebut berada di wilayah Desa {{ $desa['nama'] }} dan sampai surat ini dibuat masih berjalan. Surat keterangan ini diberikan untuk keperluan {{ $isi($keperluan) }}.</p>

    <p>Demikian surat keterangan ini dibuat dengan sebenarnya untuk dipergunakan sebagaimana mestinya.</p>

    @include('surat._ttd')
@endsection
