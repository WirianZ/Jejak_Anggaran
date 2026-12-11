@php
    $isiId = fn ($n) => filled($n) ? $n : '-';
    $lahirId = $pemohon->tanggal_lahir ? $pemohon->tanggal_lahir->locale('id')->translatedFormat('j F Y') : null;
    $ttlId = ($pemohon->tempat_lahir || $lahirId) ? trim(($pemohon->tempat_lahir ?: '').', '.($lahirId ?: ''), ' ,') : '-';
    $kerjaId = $pekerjaan ?? $pemohon->pekerjaan;
@endphp
<table class="data">
    <tr><td class="label">Nama</td><td class="titik">:</td><td>{{ $isiId($pemohon->nama_lengkap) }}</td></tr>
    <tr><td class="label">NIK</td><td class="titik">:</td><td>{{ $isiId($pemohon->nik) }}</td></tr>
    <tr><td class="label">Tempat/Tanggal Lahir</td><td class="titik">:</td><td>{{ $ttlId }}</td></tr>
    <tr><td class="label">Jenis Kelamin</td><td class="titik">:</td><td>{{ $isiId($pemohon->jenis_kelamin) }}</td></tr>
    <tr><td class="label">Agama</td><td class="titik">:</td><td>{{ $isiId($pemohon->agama) }}</td></tr>
    <tr><td class="label">Pekerjaan</td><td class="titik">:</td><td>{{ $isiId($kerjaId) }}</td></tr>
    <tr><td class="label">Status Perkawinan</td><td class="titik">:</td><td>{{ $isiId($pemohon->status_nikah) }}</td></tr>
    <tr><td class="label">Alamat</td><td class="titik">:</td><td>{{ $isiId($pemohon->alamat) }}</td></tr>
</table>
