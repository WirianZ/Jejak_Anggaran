<?php

namespace App\Http\Controllers;

use App\Models\Wilayah;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

// Tabel `wilayah` menyimpan satu baris per RT/RW. Beberapa baris dengan nama_dusun yang sama dikelompokkan menjadi satu dusun.
class WilayahDusunController extends Controller
{
    public function index()
    {
        return Inertia::render('pegawai/wilayah-dusun/index', ['dusun' => self::semua()]);
    }

    public function show(int $id)
    {
        return Inertia::render('pegawai/wilayah-dusun/detail', ['dusun' => self::cari($id)]);
    }

    public function create()
    {
        return Inertia::render('pegawai/wilayah-dusun/form', ['dusun' => null]);
    }

    public function edit(int $id)
    {
        return Inertia::render('pegawai/wilayah-dusun/form', ['dusun' => self::cari($id)]);
    }

    public function simpan(Request $request, ?int $id = null)
    {
        $data = $request->validate([
            'nama'                      => 'required|string|max:100',
            'alamat'                    => 'nullable|string|max:255',
            'deskripsi'                 => 'nullable|string|max:1000',
            'kepala_nama'               => 'nullable|string|max:100',
            'kepala_nik'                => 'nullable|digits:16',
            'kepala_telepon'            => 'nullable|string|max:20',
            'wilayah'                   => 'required|array|min:1',
            'wilayah.*.id'              => 'nullable|integer',
            'wilayah.*.rw'              => 'required|string|max:5',
            'wilayah.*.rt'              => 'required|string|max:5',
            'wilayah.*.ketua_rw'        => 'nullable|string|max:100',
            'wilayah.*.ketua_rt'        => 'nullable|string|max:100',
            'wilayah.*.jumlah_penduduk' => 'required|integer|min:0',
            'wilayah.*.jumlah_kk'       => 'required|integer|min:0',
        ]);

        $pasangan = collect($data['wilayah'])->map(fn ($w) => $w['rw'] . '/' . $w['rt']);
        if ($pasangan->duplicates()->isNotEmpty()) {
            throw ValidationException::withMessages(['wilayah' => 'Ada pasangan RW/RT yang tercatat dua kali.']);
        }

        // Baris-baris milik dusun yang sedang diedit (kosong saat tambah baru).
        $lama = $id
            ? Wilayah::where('nama_dusun', Wilayah::findOrFail($id)->nama_dusun)->get()
            : collect();

        $namaDipakai = Wilayah::where('nama_dusun', $data['nama'])
            ->whereNotIn('id_wilayah', $lama->pluck('id_wilayah'))
            ->exists();
        if ($namaDipakai) {
            throw ValidationException::withMessages(['nama' => 'Nama dusun ini sudah terdaftar.']);
        }

        DB::transaction(function () use ($data, $lama) {
            $umum = [
                'nama_dusun'         => $data['nama'],
                'alamat'             => $data['alamat'] ?: null,
                'deskripsi'          => $data['deskripsi'] ?: null,
                'nama_kepala_dusun'  => $data['kepala_nama'] ?: null,
                'nik_kepala_dusun'   => $data['kepala_nik'] ?: null,
                'no_hp_kepala_dusun' => $data['kepala_telepon'] ?: null,
            ];
            $dipakai = [];

            foreach ($data['wilayah'] as $w) {
                $isi = $umum + [
                    'rw'              => $w['rw'],
                    'rt'              => $w['rt'],
                    'ketua_rw'        => $w['ketua_rw'] ?: null,
                    'ketua_rt'        => $w['ketua_rt'] ?: null,
                    'jumlah_penduduk' => $w['jumlah_penduduk'],
                    'jumlah_kk'       => $w['jumlah_kk'],
                ];
                $baris = ! empty($w['id']) ? $lama->firstWhere('id_wilayah', $w['id']) : null;
                $baris ? $baris->update($isi) : ($baris = Wilayah::create($isi));
                $dipakai[] = $baris->id_wilayah;
            }

            // RT/RW yang dihapus dari form ikut dihapus dari tabel.
            $lama->whereNotIn('id_wilayah', $dipakai)->each->delete();
        });

        return redirect('/dashboard/pegawai/wilayah-dusun')->with('sukses', 'Data dusun berhasil disimpan.');
    }

    public function destroy(int $id)
    {
        $awal = Wilayah::findOrFail($id);
        $nama = $awal->nama_dusun;

        DB::transaction(fn () => Wilayah::where('nama_dusun', $nama)->delete());

        return redirect('/dashboard/pegawai/wilayah-dusun')->with('sukses', "Dusun {$nama} berhasil dihapus.");
    }

    private static function cari(int $id): array
    {
        return collect(self::semua())->firstWhere('id', $id) ?? abort(404);
    }

    private static function semua(): array
    {
        return Wilayah::orderBy('nama_dusun')->orderBy('rw')->orderBy('rt')->get()
            ->groupBy('nama_dusun')
            ->map(function ($baris, $nama) {
                $awal = $baris->first();
                $kepala = $baris->first(fn ($b) => filled($b->nama_kepala_dusun));

                return [
                    'id'         => $awal->id_wilayah,
                    'kode'       => 'DSN-' . str_pad($awal->id_wilayah, 3, '0', STR_PAD_LEFT),
                    'nama'       => $nama,
                    'alamat'     => $awal->alamat ?: '-',
                    'keterangan' => $awal->deskripsi ?: '-',
                    'deskripsi'  => $awal->deskripsi ?: '-',
                    'rt'         => $baris->count(),
                    'rw'         => $baris->pluck('rw')->unique()->count(),
                    'kepala'     => $kepala ? [
                        'nama'    => $kepala->nama_kepala_dusun,
                        'nik'     => $kepala->nik_kepala_dusun ?: '-',
                        'telepon' => $kepala->no_hp_kepala_dusun ?: '-',
                    ] : null,
                    'penduduk'   => ['jiwa' => (int) $baris->sum('jumlah_penduduk'), 'kk' => (int) $baris->sum('jumlah_kk')],
                    'struktur'   => $baris->groupBy('rw')->map(fn ($r, $rw) => [
                        'rw'    => $rw,
                        'ketua' => $r->first(fn ($x) => filled($x->ketua_rw))?->ketua_rw ?: '-',
                        'rt'    => $r->map(fn ($x) => ['no' => $x->rt, 'ketua' => $x->ketua_rt ?: '-'])->values()->all(),
                    ])->values()->all(),
                    'riwayat'    => [],
                    // Baris mentah per RT/RW, dipakai form edit.
                    'wilayah'    => $baris->map(fn ($b) => [
                        'id'              => $b->id_wilayah,
                        'rw'              => $b->rw,
                        'rt'              => $b->rt,
                        'ketua_rw'        => $b->ketua_rw ?? '',
                        'ketua_rt'        => $b->ketua_rt ?? '',
                        'jumlah_penduduk' => $b->jumlah_penduduk,
                        'jumlah_kk'       => $b->jumlah_kk,
                    ])->values()->all(),
                ];
            })->values()->all();
    }
}