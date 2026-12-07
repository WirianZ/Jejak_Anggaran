<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <title>{{ $judul ?? 'Surat' }}</title>
    <style>
        @page { margin: 1.8cm 2.2cm 2cm 2.2cm; }
        body { font-family: "Times New Roman", Times, serif; font-size: 12pt; line-height: 1.45; color: #000; }
        table { border-collapse: collapse; }
        .kop { width: 100%; }
        .kop td { vertical-align: middle; }
        .kop .logo { width: 80px; }
        .kop .teks { text-align: center; }
        .kop .k1 { font-size: 13pt; font-weight: bold; text-transform: uppercase; }
        .kop .k2 { font-size: 15pt; font-weight: bold; text-transform: uppercase; }
        .kop .k3 { font-size: 10pt; }
        .garis { border: 0; border-top: 3px double #000; margin: 6px 0 14px; }
        .judul { text-align: center; margin: 4px 0 2px; font-size: 13pt; font-weight: bold; text-decoration: underline; text-transform: uppercase; }
        .nomor { text-align: center; margin: 0 0 14px; }
        p { margin: 0 0 10px; text-align: justify; }
        .data { margin: 4px 0 12px 28px; }
        .data td { vertical-align: top; padding: 1px 0; }
        .data .label { width: 150px; }
        .data .titik { width: 14px; }
        .ttd { width: 100%; margin-top: 22px; }
        .ttd .kiri { width: 55%; }
        .ttd .kanan { width: 45%; text-align: center; }
        .ttd .ruang { height: 70px; }
    </style>
</head>
<body>
    @php $logo = public_path('images/logo-desa.png'); @endphp
    <table class="kop">
        <tr>
            @if (file_exists($logo))
                <td class="logo"><img src="{{ $logo }}" width="70" alt=""></td>
            @endif
            <td class="teks">
                <div class="k1">Pemerintah Kabupaten {{ $desa['kabupaten'] }}</div>
                <div class="k1">Kecamatan {{ $desa['kecamatan'] }}</div>
                <div class="k2">Desa {{ $desa['nama'] }}</div>
                <div class="k3">{{ $desa['alamat_kantor'] }}</div>
            </td>
            @if (file_exists($logo))
                <td class="logo"></td>
            @endif
        </tr>
    </table>
    <hr class="garis">

    @yield('isi')
</body>
</html>
