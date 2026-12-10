<?php

namespace App\Http\Controllers;

use App\Models\PengajuanSurat;
use App\Models\Surat;
use App\Support\TemplateSurat;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MasterJenisSuratController extends Controller
{
    private const URL = '/dashboard/pegawai/master-jenis-surat';

    public function index()
    {
        return Inertia::render('pegawai/jenis-surat/index', [
            'jenis' => Surat::withCount('pengajuan')->orderBy('id_surat')->get()->map(fn ($s) => $this->bentuk($s)),
            // Pesanan warga yang siap dibuatkan suratnya (sudah diverifikasi atau menunggu TTD), paling lama di depan.
            'pesanan' => PengajuanSurat::with(['surat', 'pemohon'])
                ->whereIn('status', [PengajuanSurat::DIVERIFIKASI, PengajuanSurat::TTD])
                ->oldest()->get()
                ->map(fn ($p) => $p->ringkas() + ['template' => TemplateSurat::ada((int) $p->id_surat)]),
        ]);
    }

    public function show(Surat $surat)
    {
        return Inertia::render('pegawai/jenis-surat/detail', ['jenis' => $this->bentuk($surat->loadCount('pengajuan'))]);
    }

    public function create()
    {
        return Inertia::render('pegawai/jenis-surat/form', ['jenis' => null]);
    }

    public function edit(Surat $surat)
    {
        return Inertia::render('pegawai/jenis-surat/form', ['jenis' => $this->bentuk($surat)]);
    }

    public function store(Request $request)
    {
        Surat::create($this->validasi($request));

        return redirect(self::URL)->with('sukses', 'Jenis surat disimpan.');
    }

    public function update(Request $request, Surat $surat)
    {
        $surat->update($this->validasi($request));

        return redirect(self::URL)->with('sukses', 'Perubahan disimpan.');
    }

    public function destroy(Surat $surat)
    {
        if ($surat->pengajuan()->exists()) {
            return back()->with('galat', 'Jenis surat sudah punya pengajuan. Nonaktifkan saja.');
        }
        $surat->delete();

        return redirect(self::URL)->with('sukses', 'Jenis surat dihapus.');
    }

    private function validasi(Request $request): array
    {
        return $request->validate([
            'nama_surat' => ['required', 'string', 'max:100'],
            'deskripsi' => ['required', 'string', 'max:500'],
            'persyaratan' => ['nullable', 'string', 'max:1000'],
            'aktif' => ['required', 'boolean'],
            'isian' => ['present', 'array', 'max:20'],
            'isian.*.label' => ['required', 'string', 'max:100'],
            'isian.*.tipe' => ['required', 'in:Teks,Angka,Tanggal'],
            'isian.*.wajib' => ['required', 'boolean'],
        ]);
    }

    private function bentuk(Surat $s): array
    {
        return [
            'id' => $s->id_surat,
            'nama_surat' => $s->nama_surat,
            'deskripsi' => $s->deskripsi ?? '',
            'persyaratan' => $s->persyaratan ?? '',
            'aktif' => $s->aktif ?? true,
            'jumlah' => $s->pengajuan_count ?? 0,
            'template' => TemplateSurat::ada((int) $s->id_surat),
            'isian' => $s->isian ?? [],
        ];
    }
}