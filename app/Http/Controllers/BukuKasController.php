<?php

namespace App\Http\Controllers;

use App\Support\DataKas;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;

class BukuKasController extends Controller
{
    public function index()
    {
        return Inertia::render('dashboard/bukukas', [
            'transaksi' => DataKas::transaksi(),
            'anggaran' => DataKas::anggaran(),
            'daftarTahun' => DataKas::daftarTahun(),
        ]);
    }

    public function store(Request $request)
    {
        $d = $request->validate($this->aturan());
        $lampiran = $this->prosesLampiranBaru($request);

        $id = DB::transaction(function () use ($d, $lampiran) {
            $tahun = substr($d['tanggal'], 0, 4);
            $terakhir = DB::table('transaksi_kas')
                ->where('id', 'like', "TRX-{$tahun}-%")
                ->lockForUpdate()
                ->pluck('id')
                ->map(fn ($kode) => (int) substr((string) $kode, strrpos((string) $kode, '-') + 1))
                ->max() ?? 0;

            $idBaru = sprintf('TRX-%s-%04d', $tahun, $terakhir + 1);
            $riwayat = is_array($d['riwayat'] ?? null) && $d['riwayat'] !== []
                ? $d['riwayat']
                : [[
                    'id' => "{$idBaru}-r1",
                    'waktu' => now()->format('Y-m-d\TH:i'),
                    'oleh' => request()->user()?->nama_lengkap ?? 'Pegawai',
                    'aksi' => 'Transaksi dicatat.',
                ]];

            DB::table('transaksi_kas')->insert(['id' => $idBaru] + $this->baris($d, $lampiran, $riwayat));

            return $idBaru;
        });

        return back()->with('sukses', "Transaksi {$id} berhasil ditambahkan.");
    }

    public function update(Request $request, string $id)
    {
        $lama = DB::table('transaksi_kas')->where('id', $id)->first();
        abort_if(! $lama, 404);

        $d = $request->validate($this->aturan());
        $lampiranLamaDb = json_decode($lama->lampiran ?: '[]', true) ?: [];

        if ($request->hasFile('lampiran_file')) {
            foreach ($lampiranLamaDb as $l) {
                if (! empty($l['path'])) {
                    Storage::disk('public')->delete($l['path']);
                }
            }
            $lampiran = $this->prosesLampiranBaru($request);
        } elseif ($request->boolean('hapus_lampiran')) {
            foreach ($lampiranLamaDb as $l) {
                if (! empty($l['path'])) {
                    Storage::disk('public')->delete($l['path']);
                }
            }
            $lampiran = [];
        } else {
            $lampiran = $lampiranLamaDb;
        }

        $riwayat = is_array($d['riwayat'] ?? null) ? $d['riwayat'] : (json_decode($lama->riwayat ?: '[]', true) ?: []);
        DB::table('transaksi_kas')->where('id', $id)->update($this->baris($d, $lampiran, $riwayat));

        return back()->with('sukses', "Transaksi {$id} berhasil diperbarui.");
    }

    public function destroy(string $id)
    {
        $lama = DB::table('transaksi_kas')->where('id', $id)->first();
        abort_if(! $lama, 404);

        foreach (json_decode($lama->lampiran ?: '[]', true) ?: [] as $l) {
            if (! empty($l['path'])) {
                Storage::disk('public')->delete($l['path']);
            }
        }

        DB::table('transaksi_kas')->where('id', $id)->delete();

        return back()->with('sukses', "Transaksi {$id} dihapus.");
    }

    public function simpanAnggaran(Request $request)
    {
        $d = $request->validate([
            'tahun' => ['required', 'integer', 'min:2000', 'max:2100'],
            'alokasi' => ['required', 'array'],
            'alokasi.*' => ['required', 'integer', 'min:0'],
            'target' => ['required', 'array'],
            'target.*' => ['required', 'integer', 'min:0'],
        ]);

        DB::transaction(function () use ($d) {
            foreach (['alokasi', 'target'] as $tipe) {
                foreach ($d[$tipe] as $kunci => $jumlah) {
                    DB::table('anggaran_kas')->updateOrInsert(
                        ['tahun' => (int) $d['tahun'], 'tipe' => $tipe, 'kunci' => (string) $kunci],
                        ['jumlah' => (int) $jumlah],
                    );
                }
            }
        });

        return back()->with('sukses', "Pagu dan alokasi anggaran tahun {$d['tahun']} berhasil disimpan.");
    }

    private function aturan(): array
    {
        return [
            'tanggal' => 'required|date',
            'jenis' => 'required|in:pemasukan,pengeluaran',
            'nama' => 'required|string|max:150',
            'keterangan' => 'nullable|string',
            'kategori' => 'required|string|max:60',
            'sektor' => 'nullable|string|max:30',
            'sumber' => 'required|string|max:30',
            'jumlah' => 'required|integer|min:1',
            'ket_lampiran' => 'nullable|string|max:200',
            'riwayat' => 'nullable|array',
            'lampiran_file' => 'nullable|file|mimes:jpg,jpeg,png,webp,pdf|max:2048',
        ];
    }

    private function prosesLampiranBaru(Request $request): array
    {
        if (! $request->hasFile('lampiran_file')) {
            return [];
        }

        $file = $request->file('lampiran_file');
        $ukuran = $file->getSize() ?: 0;

        return [[
            'id' => 'kas-'.Str::lower(Str::random(8)),
            'nama' => $file->getClientOriginalName(),
            'tipe' => str_starts_with((string) $file->getMimeType(), 'image/') ? 'foto' : 'dokumen',
            'ukuran' => $ukuran >= 1048576
                ? number_format($ukuran / 1048576, 1, ',', '.').' MB'
                : max(1, (int) round($ukuran / 1024)).' KB',
            'path' => $file->store('buku-kas', 'public'),
        ]];
    }

    private function baris(array $d, array $lampiran, array $riwayat): array
    {
        return [
            'tanggal' => $d['tanggal'],
            'jenis' => $d['jenis'],
            'nama' => $d['nama'],
            'keterangan' => $d['keterangan'] ?? '',
            'kategori' => $d['kategori'],
            'sektor' => $d['jenis'] === 'pengeluaran' ? ($d['sektor'] ?? null) : null,
            'sumber' => $d['sumber'],
            'jumlah' => $d['jumlah'],
            'lampiran' => json_encode($lampiran),
            'ket_lampiran' => $lampiran !== [] ? ($d['ket_lampiran'] ?? '') : '',
            'riwayat' => json_encode($riwayat),
        ];
    }
}
