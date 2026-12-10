@extends('surat.layout', ['judul' => 'Surat Keterangan Kelahiran'])

@section('isi')
    @php
        $isi = fn ($n) => filled($n) ? $n : '-';
        $tglLahirBayi = '-';
        if (filled($data['tanggal_lahir_bayi'] ?? null)) {
            try {
                $tglLahirBayi = \Illuminate\Support\Carbon::parse($data['tanggal_lahir_bayi'])->locale('id')->translatedFormat('l, j F Y');
            } catch (\Throwable) {
                $tglLahirBayi = (string) $data['tanggal_lahir_bayi'];
            }
        }
    @endphp

    <div class="judul">Surat Keterangan Kelahiran</div>
    <div class="nomor">Nomor: {{ $nomor }}</div>

    <p>Yang bertanda tangan di bawah ini, {{ $ttd['jabatan'] }} Desa {{ $desa['nama'] }}, Kecamatan {{ $desa['kecamatan'] }}, Kabupaten {{ $desa['kabupaten'] }}, menerangkan bahwa telah lahir seorang anak:</p>

    <table class="data">
        <tr><td class="label">Nama</td><td class="titik">:</td><td>{{ $isi($data['nama_bayi'] ?? null) }}</td></tr>
        <tr><td class="label">Jenis Kelamin</td><td class="titik">:</td><td>{{ $isi($data['jenis_kelamin_bayi'] ?? null) }}</td></tr>
        <tr><td class="label">Hari/Tanggal Lahir</td><td class="titik">:</td><td>{{ $tglLahirBayi }}</td></tr>
        <tr><td class="label">Tempat Lahir</td><td class="titik">:</td><td>{{ $isi($data['tempat_lahir_bayi'] ?? null) }}</td></tr>
        <tr><td class="label">Nama Ayah</td><td class="titik">:</td><td>{{ $isi($data['nama_ayah'] ?? null) }}</td></tr>
        <tr><td class="label">Nama Ibu</td><td class="titik">:</td><td>{{ $isi($data['nama_ibu'] ?? null) }}</td></tr>
    </table>

    <p>Kelahiran tersebut dilaporkan oleh:</p>

    @include('surat._identitas')

    <p>Surat keterangan ini diberikan untuk keperluan {{ $isi($keperluan) }}.</p>

    <p>Demikian surat keterangan ini dibuat dengan sebenarnya untuk dipergunakan sebagaimana mestinya.</p>

    @include('surat._ttd')
@endsection
