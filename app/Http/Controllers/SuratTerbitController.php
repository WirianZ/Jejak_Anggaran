<?php

namespace App\Http\Controllers;

use App\Models\PengajuanSurat;
use App\Models\ProfilDesa;
use App\Models\SuratTerbit;
use App\Support\FieldSurat;
use App\Support\TemplateSurat;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Pembuatan surat: pegawai mengisi nomor, tanggal, dan penandatangan (status -> ttd),
 * mencetak PDF untuk ditandatangani, lalu menerbitkannya (status -> terbit).
 */
class SuratTerbitController extends Controller
{
    private const URL_MANAJEMEN = '/dashboard/pegawai/manajemen-surat';
    private const URL_MASTER = '/dashboard/pegawai/master-jenis-surat';

    public function buat(Request $request, PengajuanSurat $pengajuan): Response|RedirectResponse
    {
        if ($galat = $this->alasanTidakBisaDibuat($pengajuan)) {
            return redirect($this->halamanAsal($request, $pengajuan))->with('galat', $galat);
        }

        $pengajuan->load(['surat', 'pemohon', 'suratTerbit']);
        $surat = $pengajuan->suratTerbit;
        $desa = ProfilDesa::untukSurat();

        return Inertia::render('pegawai/surat/buat', [
            'pengajuan' => [
                ...$pengajuan->ringkas(),
                'keperluan' => $pengajuan->keperluan,
                'rincian' => FieldSurat::rincian((int) $pengajuan->id_surat, $pengajuan->data),
            ],
            'form' => [
                'nomor_surat' => $surat?->nomor_surat ?? $this->nomorUsulan(),
                'tanggal_surat' => ($surat?->tanggal_surat ?? now())->toDateString(),
                'penandatangan_nama' => $surat?->penandatangan_nama ?? $desa['kepala_desa'],
                'penandatangan_jabatan' => $surat?->penandatangan_jabatan ?? $desa['jabatan_penandatangan'],
            ],
            'sudahAda' => (bool) $surat,
            'dariMaster' => $this->dariMaster($request),
            'dasar' => $this->dasar($request, $pengajuan),
            'daftarUrl' => $this->dariMaster($request) ? self::URL_MASTER : self::URL_MANAJEMEN,
            'pdfUrl' => $surat ? $this->dasar($request, $pengajuan).'/surat.pdf' : null,
        ]);
    }

    public function simpan(Request $request, PengajuanSurat $pengajuan): RedirectResponse
    {
        if ($galat = $this->alasanTidakBisaDibuat($pengajuan)) {
            return redirect($this->halamanAsal($request, $pengajuan))->with('galat', $galat);
        }

        $data = $request->validate([
            'nomor_surat' => ['required', 'string', 'max:50', Rule::unique('surat_terbit', 'nomor_surat')->ignore($pengajuan->id_pengajuan, 'id_pengajuan')],
            'tanggal_surat' => ['required', 'date'],
            'penandatangan_nama' => ['required', 'string', 'max:150'],
            'penandatangan_jabatan' => ['required', 'string', 'max:100'],
        ], [
            'nomor_surat.required' => 'Nomor surat wajib diisi.',
            'nomor_surat.unique' => 'Nomor surat ini sudah dipakai surat lain.',
            'nomor_surat.max' => 'Nomor surat maksimal 50 karakter.',
            'tanggal_surat.required' => 'Tanggal surat wajib diisi.',
            'tanggal_surat.date' => 'Tanggal surat tidak valid.',
            'penandatangan_nama.required' => 'Nama penandatangan wajib diisi.',
            'penandatangan_jabatan.required' => 'Jabatan penandatangan wajib diisi.',
        ]);

        $pegawaiId = $request->user()->getKey();

        $berhasil = DB::transaction(function () use ($pengajuan, $data, $pegawaiId) {
            $baru = PengajuanSurat::whereKey($pengajuan->getKey())->lockForUpdate()->first();

            if (! $baru || ! in_array($baru->status, [PengajuanSurat::DIVERIFIKASI, PengajuanSurat::TTD], true)) {
                return false;
            }

            SuratTerbit::updateOrCreate(
                ['id_pengajuan' => $baru->id_pengajuan],
                $data + ['id_pembuat' => $pegawaiId],
            );

            if ($baru->status === PengajuanSurat::DIVERIFIKASI) {
                $baru->update(['status' => PengajuanSurat::TTD, 'id_pegawai' => $pegawaiId]);
                $baru->riwayat()->create([
                    'status' => PengajuanSurat::TTD,
                    'id_user' => $pegawaiId,
                    'catatan' => 'Surat dibuat dengan nomor '.$data['nomor_surat'].', menunggu tanda tangan.',
                ]);
            }

            return true;
        });

        if (! $berhasil) {
            return redirect($this->halamanAsal($request, $pengajuan))
                ->with('galat', 'Status pengajuan sudah berubah, surat tidak dapat disimpan.');
        }

        // Dari Master Jenis Surat tetap di halaman buat surat (ada tombol PDF dan Terbitkan di sana).
        $tujuan = $this->dariMaster($request) ? $this->dasar($request, $pengajuan).'/buat-surat' : $this->dasar($request, $pengajuan);

        return redirect($tujuan)
            ->with('sukses', 'Surat disimpan. Cetak PDF-nya untuk ditandatangani, lalu terbitkan.');
    }

    public function pdf(PengajuanSurat $pengajuan)
    {
        $pengajuan->load(['surat', 'pemohon', 'suratTerbit']);
        $surat = $pengajuan->suratTerbit;
        $view = TemplateSurat::view((int) $pengajuan->id_surat);

        abort_unless(
            $surat && $view && in_array($pengajuan->status, [PengajuanSurat::TTD, PengajuanSurat::TERBIT], true),
            404,
        );

        $nama = 'Surat-'.Str::slug($pengajuan->surat->nama_surat).'-'.Str::slug($pengajuan->pemohon->nama_lengkap).'.pdf';

        return Pdf::loadView($view, $this->dataSurat($pengajuan, $surat))
            ->setPaper('a4', 'portrait')
            ->stream($nama);
    }

    public function unduhWarga(Request $request, string $kode)
    {
        $pengajuan = PengajuanSurat::with(['surat', 'pemohon', 'suratTerbit'])
            ->where('nomor', strtoupper(trim($kode)))
            ->firstOrFail();

        $user = $request->user();
        abort_unless($user && ((int) $pengajuan->id_pemohon === (int) $user->getKey() || $user->isPegawai()), 403);

        $surat = $pengajuan->suratTerbit;
        $view = TemplateSurat::view((int) $pengajuan->id_surat);
        abort_unless($surat && $view && $pengajuan->status === PengajuanSurat::TERBIT, 404);

        $nama = 'Surat-'.Str::slug($pengajuan->surat?->nama_surat ?? 'surat').'-'.Str::slug($pengajuan->nomor).'.pdf';

        return Pdf::loadView($view, $this->dataSurat($pengajuan, $surat))
            ->setPaper('a4', 'portrait')
            ->download($nama);
    }

    public function terbitkan(Request $request, PengajuanSurat $pengajuan): RedirectResponse
    {
        $pegawaiId = $request->user()->getKey();

        $berhasil = DB::transaction(function () use ($pengajuan, $pegawaiId) {
            $baru = PengajuanSurat::whereKey($pengajuan->getKey())->lockForUpdate()->first();
            $surat = $baru ? SuratTerbit::where('id_pengajuan', $baru->id_pengajuan)->first() : null;

            if (! $baru || ! $surat || $baru->status !== PengajuanSurat::TTD) {
                return false;
            }

            $surat->update(['diterbitkan_at' => now()]);
            $baru->update(['status' => PengajuanSurat::TERBIT, 'id_pegawai' => $pegawaiId]);
            $baru->riwayat()->create([
                'status' => PengajuanSurat::TERBIT,
                'id_user' => $pegawaiId,
                'catatan' => 'Surat nomor '.$surat->nomor_surat.' diterbitkan.',
            ]);

            return true;
        });

        if (! $berhasil) {
            $galat = 'Surat tidak dapat diterbitkan: status berubah atau surat belum dibuat.';

            return $this->dariMaster($request)
                ? redirect(self::URL_MASTER)->with('galat', $galat)
                : back()->with('galat', $galat);
        }

        return $this->dariMaster($request)
            ? redirect(self::URL_MASTER)->with('sukses', 'Surat diterbitkan.')
            : back()->with('sukses', 'Surat diterbitkan.');
    }

    /** Pesan galat bila pengajuan belum boleh dibuatkan surat, atau null bila boleh. */
    private function alasanTidakBisaDibuat(PengajuanSurat $pengajuan): ?string
    {
        if (! TemplateSurat::ada((int) $pengajuan->id_surat)) {
            return 'Template surat untuk jenis ini belum tersedia.';
        }

        if (! in_array($pengajuan->status, [PengajuanSurat::DIVERIFIKASI, PengajuanSurat::TTD], true)) {
            return 'Surat hanya bisa dibuat untuk pengajuan yang sudah diverifikasi dan belum terbit.';
        }

        return null;
    }

    private function nomorUsulan(): string
    {
        $tahun = now()->year;
        $urut = SuratTerbit::whereYear('created_at', $tahun)->count() + 1;
        $desa = ProfilDesa::untukSurat();

        return sprintf('%03d/%s/%d', $urut, $desa['kode_surat'], $tahun);
    }

    /** True bila permintaan datang dari menu Master Jenis Surat (bukan Meja Kerja Surat). */
    private function dariMaster(Request $request): bool
    {
        return $request->is('dashboard/pegawai/master-jenis-surat/*');
    }

    /** Alamat dasar satu pengajuan, sesuai menu asalnya. */
    private function dasar(Request $request, PengajuanSurat $pengajuan): string
    {
        return $this->dariMaster($request)
            ? self::URL_MASTER.'/pesanan/'.$pengajuan->id_pengajuan
            : self::URL_MANAJEMEN.'/'.$pengajuan->id_pengajuan;
    }

    /** Tujuan bila pengajuan belum boleh dibuatkan surat. */
    private function halamanAsal(Request $request, PengajuanSurat $pengajuan): string
    {
        return $this->dariMaster($request) ? self::URL_MASTER : self::URL_MANAJEMEN.'/'.$pengajuan->id_pengajuan;
    }

    /** Data yang dikirim ke template Blade. */
    private function dataSurat(PengajuanSurat $pengajuan, SuratTerbit $surat): array
    {
        $rincian = $pengajuan->surat
            ? FieldSurat::rincianUntukSurat($pengajuan->surat, $pengajuan->data)
            : FieldSurat::rincian((int) $pengajuan->id_surat, $pengajuan->data);

        return [
            'judulSurat' => $pengajuan->surat?->nama_surat ?? 'Surat Keterangan',
            'rincian' => $rincian,
            'desa' => ProfilDesa::untukSurat(),
            'pemohon' => $pengajuan->pemohon,
            'data' => $pengajuan->data ?? [],
            'keperluan' => $pengajuan->keperluan,
            'nomor' => $surat->nomor_surat,
            'tanggal' => $surat->tanggal_surat->locale('id')->translatedFormat('j F Y'),
            'ttd' => ['nama' => $surat->penandatangan_nama, 'jabatan' => $surat->penandatangan_jabatan],
        ];
    }
}
