@extends('surat.layout', ['judul' => 'Surat Pengantar SKCK'])

@section('isi')
    @php
        $isi = fn ($n) => filled($n) ? $n : '-';
    @endphp

    <div class="judul">Surat Pengantar SKCK</div>
    <div class="nomor">Nomor: {{ $nomor }}</div>

    <p>Yang bertanda tangan di bawah ini, {{ $ttd['jabatan'] }} Desa {{ $desa['nama'] }}, Kecamatan {{ $desa['kecamatan'] }}, Kabupaten {{ $desa['kabupaten'] }}, menerangkan bahwa:</p>

    @include('surat._identitas', ['pekerjaan' => $data['pekerjaan'] ?? null])

    <table class="data">
        <tr><td class="label">Pendidikan Terakhir</td><td class="titik">:</td><td>{{ $isi($data['pendidikan_terakhir'] ?? null) }}</td></tr>
    </table>

    <p>
        Orang tersebut di atas benar warga Desa {{ $desa['nama'] }} dan sepanjang pengetahuan kami berkelakuan baik.
        Surat pengantar ini dibuat untuk keperluan {{ $isi($keperluan) }}, sebagai kelengkapan persyaratan pengurusan Surat Keterangan Catatan Kepolisian (SKCK).
    </p>

    <p>Demikian surat pengantar ini dibuat dengan sebenarnya untuk dipergunakan sebagaimana mestinya.</p>

    @include('surat._ttd')
@endsection
