<?php

namespace App\Http\Controllers;

use App\Models\Pengaduan;
use App\Models\PengajuanSurat;
use App\Models\Surat;
use App\Support\FieldSurat;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class WargaSuratController extends Controller
{
    public function index(Request $request)
    {
        return Inertia::render('dashboard/warga', [
            'proyek' => \App\Support\DataProyek::publik(), 
            'surat' => PengajuanSurat::with('surat')
                ->where('id_pemohon', $request->user()->getKey())
                ->latest()->get()
                ->map(fn ($p) => [
                    'kode' => $p->nomor,
                    'nama' => $p->surat?->nama_surat ?? 'Surat',
                    'keperluan' => $p->keperluan,
                    'tanggal' => $p->created_at->format('Y-m-d'),
                    'status' => $p->status,
                ]),
            'jenisSurat' => Surat::where('aktif', true)->get()
                ->map(fn ($s) => [
                    'id' => $s->id_surat,
                    'nama' => $s->nama_surat,
                    'fields' => FieldSurat::untukForm($s),
                ]),
            'pengaduan' => Pengaduan::where('user_id', $request->user()->getKey())
                ->latest()
                ->get()
                ->map(function (Pengaduan $p) {
                    $tahun = $p->created_at?->format('Y') ?? now()->format('Y');
                    $kode = 'ADU-'.$tahun.'-'.str_pad((string) $p->id, 4, '0', STR_PAD_LEFT);
                    $komunikasi = is_array($p->komunikasi) && $p->komunikasi !== []
                        ? $p->komunikasi
                        : ($p->tanggapan
                            ? [[
                                'id' => 't'.$p->id,
                                'dari' => 'pegawai',
                                'nama' => $p->ditangani_oleh ?: 'Pegawai',
                                'waktu' => $p->updated_at?->format('Y-m-d\TH:i') ?? '',
                                'isi' => $p->tanggapan,
                            ]]
                            : []);

                    return [
                        'kode' => $kode,
                        'subjek' => $p->judul,
                        'deskripsi' => $p->isi,
                        'kategori' => $p->kategori,
                        'status' => $p->statusAman(),
                        'diarsipkan' => (bool) $p->diarsipkan,
                        'ditangani_oleh' => $p->ditangani_oleh,
                        'anonim' => (bool) $p->anonim,
                        'tanggal' => $p->created_at?->format('Y-m-d') ?? '',
                        'lampiran' => array_map(fn ($l) => [
                            'id' => $l['id'] ?? '',
                            'nama' => $l['nama'] ?? 'lampiran',
                            'tipe' => $l['tipe'] ?? 'dokumen',
                            'ukuran' => $l['ukuran'] ?? '',
                        ], is_array($p->lampiran) ? $p->lampiran : []),
                        'komunikasi' => $komunikasi,
                        'penolakan' => $p->penolakan,
                    ];
                })
                ->values(),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate(['id_surat' => ['required', 'exists:surat,id_surat']]);
        $surat = Surat::findOrFail((int) $request->id_surat);
        $id = (int) $surat->id_surat;

        $aturan = [
            'keperluan' => ['required', 'string', 'min:5', 'max:255'],
            'berkas' => ['required', 'array', 'min:1', 'max:4'],
            'berkas.*' => ['file', 'mimes:jpg,jpeg,png,webp,pdf', 'max:2048'],
        ];
        foreach (FieldSurat::untukForm($surat) as $field) {
            $kunci = $field['key'];
            $rule = [$field['wajib'] ? 'required' : 'nullable'];
            if ($field['tipe'] === 'Tanggal') {
                $rule[] = 'date';
            } elseif ($field['tipe'] === 'Angka') {
                $rule[] = 'numeric';
            } else {
                $rule[] = 'string';
                $rule[] = 'max:255';
            }
            $aturan["data.$kunci"] = $rule;
        }
        $isi = $request->validate($aturan);

        $nomor = 'PS-'.now()->format('ymdHis').'-'.$request->user()->getKey();

        DB::transaction(function () use ($request, $isi, $id, $nomor) {
            $pengajuan = PengajuanSurat::create([
                'nomor' => $nomor,
                'id_surat' => $id,
                'id_pemohon' => $request->user()->getKey(),
                'keperluan' => $isi['keperluan'],
                'data' => $isi['data'] ?? [],
                'status' => PengajuanSurat::DIAJUKAN,
            ]);

            foreach ($request->file('berkas') as $file) {
                $pengajuan->lampiran()->create([
                    'jenis' => 'Dokumen pendukung',
                    'nama_asli' => $file->getClientOriginalName(),
                    // disk "local" = tidak bisa dibuka publik (KTP/KK)
                    'path' => $file->store('lampiran', 'local'),
                ]);
            }

            $pengajuan->riwayat()->create([
                'status' => PengajuanSurat::DIAJUKAN,
                'id_user' => $request->user()->getKey(),
                'catatan' => 'Pengajuan dikirim oleh warga.',
            ]);
        });

        return back()->with('sukses', $nomor);
    }
}