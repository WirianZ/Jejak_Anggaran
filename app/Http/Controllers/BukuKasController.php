<?php

namespace App\Http\Controllers;

use App\Support\DataKas;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class BukuKasController extends Controller
{
    public function index()
    {
        return Inertia::render('dashboard/bukukas', [
            'transaksi' => DataKas::transaksi(),
            'anggaran' => DataKas::anggaran(),
        ]);
    }

    public function store(Request $request)
    {
        $d = $request->validate($this->aturan() + ['id' => 'required|string|max:20|unique:transaksi_kas,id']);
        DB::table('transaksi_kas')->insert(['id' => $d['id']] + $this->baris($d));

        return back();
    }

    public function update(Request $request, string $id)
    {
        $d = $request->validate($this->aturan());
        DB::table('transaksi_kas')->where('id', $id)->update($this->baris($d));

        return back();
    }

    public function destroy(string $id)
    {
        DB::table('transaksi_kas')->where('id', $id)->delete();

        return back();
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
            'lampiran' => 'nullable|array',
            'ket_lampiran' => 'nullable|string|max:200',
            'riwayat' => 'nullable|array',
        ];
    }

    private function baris(array $d): array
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
            'lampiran' => json_encode($d['lampiran'] ?? []),
            'ket_lampiran' => $d['ket_lampiran'] ?? '',
            'riwayat' => json_encode($d['riwayat'] ?? []),
        ];
    }
}