@extends('surat.layout', ['judul' => $judulSurat ?? 'Surat Keterangan'])

@section('isi')
    @php
        $isi = fn ($nilai) => filled($nilai) ? $nilai : '-';
        $lahir = $pemohon->tanggal_lahir ? $pemohon->tanggal_lahir->locale('id')->translatedFormat('j F Y') : null;
        $ttl = ($pemohon->tempat_lahir || $lahir) ? trim(($pemohon->tempat_lahir ?: '').', '.($lahir ?: ''), ' ,') : '-';
    @endphp

    <div class="judul">{{ $judulSurat ?? 'Surat Keterangan' }}</div>
    <div class="nomor">Nomor: {{ $nomor }}</div>

    <p>Yang bertanda tangan di bawah ini, {{ $ttd['jabatan'] }} Desa {{ $desa['nama'] }}, Kecamatan {{ $desa['kecamatan'] }}, Kabupaten {{ $desa['kabupaten'] }}, menerangkan bahwa:</p>

    <table class="data">
        <tr><td class="label">Nama</td><td class="titik">:</td><td>{{ $isi($pemohon->nama_lengkap) }}</td></tr>
        <tr><td class="label">NIK</td><td class="titik">:</td><td>{{ $isi($pemohon->nik) }}</td></tr>
        <tr><td class="label">Tempat/Tanggal Lahir</td><td class="titik">:</td><td>{{ $ttl }}</td></tr>
        <tr><td class="label">Jenis Kelamin</td><td class="titik">:</td><td>{{ $isi($pemohon->jenis_kelamin) }}</td></tr>
        <tr><td class="label">Agama</td><td class="titik">:</td><td>{{ $isi($pemohon->agama) }}</td></tr>
        <tr><td class="label">Pekerjaan</td><td class="titik">:</td><td>{{ $isi($pemohon->pekerjaan) }}</td></tr>
        <tr><td class="label">Alamat</td><td class="titik">:</td><td>{{ $isi($pemohon->alamat) }}</td></tr>
    </table>

    @if (! empty($rincian))
        <p>Dengan rincian keterangan sebagai berikut:</p>
        <table class="data">
            @foreach ($rincian as $baris)
                <tr><td class="label">{{ $baris['label'] }}</td><td class="titik">:</td><td>{{ $isi($baris['nilai']) }}</td></tr>
            @endforeach
        </table>
    @endif

    <p>Surat ini diberikan untuk keperluan {{ $isi($keperluan) }}.</p>

    <p>Demikian surat ini dibuat dengan sebenarnya untuk dipergunakan sebagaimana mestinya.</p>

    @include('surat._ttd')
@endsection
