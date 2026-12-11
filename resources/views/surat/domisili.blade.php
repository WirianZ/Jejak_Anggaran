@extends('surat.layout', ['judul' => 'Surat Keterangan Domisili'])

@section('isi')
    @php
        $isi = fn ($nilai) => filled($nilai) ? $nilai : '-';
        $lahir = $pemohon->tanggal_lahir ? $pemohon->tanggal_lahir->locale('id')->translatedFormat('j F Y') : null;
        $ttl = ($pemohon->tempat_lahir || $lahir) ? trim(($pemohon->tempat_lahir ?: '').', '.($lahir ?: ''), ' ,') : '-';
    @endphp

    <div class="judul">Surat Keterangan Domisili</div>
    <div class="nomor">Nomor: {{ $nomor }}</div>

    <p>Yang bertanda tangan di bawah ini, {{ $ttd['jabatan'] }} Desa {{ $desa['nama'] }}, Kecamatan {{ $desa['kecamatan'] }}, Kabupaten {{ $desa['kabupaten'] }}, menerangkan bahwa:</p>

    <table class="data">
        <tr><td class="label">Nama</td><td class="titik">:</td><td>{{ $isi($pemohon->nama_lengkap) }}</td></tr>
        <tr><td class="label">NIK</td><td class="titik">:</td><td>{{ $isi($pemohon->nik) }}</td></tr>
        <tr><td class="label">Tempat/Tanggal Lahir</td><td class="titik">:</td><td>{{ $ttl }}</td></tr>
        <tr><td class="label">Jenis Kelamin</td><td class="titik">:</td><td>{{ $isi($pemohon->jenis_kelamin) }}</td></tr>
        <tr><td class="label">Agama</td><td class="titik">:</td><td>{{ $isi($pemohon->agama) }}</td></tr>
        <tr><td class="label">Pekerjaan</td><td class="titik">:</td><td>{{ $isi($pemohon->pekerjaan) }}</td></tr>
        <tr><td class="label">Status Perkawinan</td><td class="titik">:</td><td>{{ $isi($pemohon->status_nikah) }}</td></tr>
    </table>

    <p>
        Berdasarkan keterangan yang bersangkutan dan data yang ada pada kami, orang tersebut di atas
        benar berdomisili di {{ $isi($data['alamat_tinggal'] ?? null) }}
        @if (filled($data['rt'] ?? null)) RT {{ $data['rt'] }} @endif
        @if (filled($data['rw'] ?? null)) RW {{ $data['rw'] }} @endif
        Desa {{ $desa['nama'] }}, Kecamatan {{ $desa['kecamatan'] }}, Kabupaten {{ $desa['kabupaten'] }}
        @if (filled($data['lama_menetap'] ?? null)), dan telah menetap di alamat tersebut selama {{ $data['lama_menetap'] }}@endif.
    </p>

    <p>Surat keterangan ini diberikan untuk keperluan {{ $isi($keperluan) }}.</p>

    <p>Demikian surat keterangan ini dibuat dengan sebenarnya untuk dipergunakan sebagaimana mestinya.</p>

    <table class="ttd">
        <tr>
            <td class="kiri"></td>
            <td class="kanan">
                {{ $desa['nama'] }}, {{ $tanggal }}<br>
                {{ $ttd['jabatan'] }} {{ $desa['nama'] }}
                <div class="ruang"></div>
                <strong><u>{{ $ttd['nama'] }}</u></strong>
            </td>
        </tr>
    </table>
@endsection
