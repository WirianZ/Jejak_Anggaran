import { useEffect, useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import SuratStatusBadge from '../../../features/dashboard-pegawai/shared/suratstatus';
import { Pesan } from '../../../features/dashboard-pegawai/jenis-surat/bagian';
import { Kartu, Daftar } from '../../../features/dashboard-pegawai/surat/kartu';
import DokumenPersyaratan from '../../../features/dashboard-pegawai/surat/dokumenpersyaratan';
import RiwayatStatus from '../../../features/dashboard-pegawai/surat/riwayatstatus';
import PanelAksi from '../../../features/dashboard-pegawai/surat/panelaksi';
import { URL_MEJA } from '../../../features/dashboard-pegawai/surat/gaya';

// Detail pengajuan: data pemohon, dokumen persyaratan, riwayat, dan tindakan pegawai.
// Pembuatan surat bukan di sini, melainkan di Master Jenis Surat (tab Pesanan Warga).
export default function DetailSurat({ pengajuan }) {
    const p = pengajuan.pemohonDetail;
    const perluCatatan = ['perbaikan', 'ditolak'].includes(pengajuan.status) && pengajuan.catatan;

    // Status pemeriksaan dokumen disimpan di server agar tetap bertahan setelah reload.
    const [diperiksa, setDiperiksa] = useState(() => new Set(pengajuan.lampiran.filter((l) => l.terverifikasi).map((l) => l.id)));
    useEffect(() => {
        setDiperiksa(new Set(pengajuan.lampiran.filter((l) => l.terverifikasi).map((l) => l.id)));
    }, [pengajuan.lampiran]);

    const tandai = (id) => {
        const nilaiBaru = !diperiksa.has(id);
        setDiperiksa((lama) => {
            const baru = new Set(lama);
            nilaiBaru ? baru.add(id) : baru.delete(id);
            return baru;
        });
        router.patch(
            `${URL_MEJA}/${pengajuan.id}/lampiran/${id}/periksa`,
            { terverifikasi: nilaiBaru },
            { preserveScroll: true },
        );
    };
    const belumDiperiksa = pengajuan.lampiran.filter((l) => !diperiksa.has(l.id)).length;

    return (
        <>
            <Head title={`${pengajuan.nomor} - Meja Kerja Surat`} />
            <EmployeeLayout aktif="surat" judul="Meja Kerja Surat">
                <Link href={URL_MEJA} className="inline-flex h-9 w-fit items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30">
                    <ArrowLeft className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    Kembali ke daftar pengajuan
                </Link>

                <Pesan />

                <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0">
                            <p className="font-mono text-xs font-bold text-blue-600">{pengajuan.nomor}</p>
                            <h1 className="mt-1 text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">{pengajuan.jenis}</h1>
                        </div>
                        <SuratStatusBadge status={pengajuan.status} />
                    </div>
                    <dl className="mt-4 grid gap-x-6 gap-y-3 border-t border-slate-100 pt-4 text-xs sm:grid-cols-3 sm:text-[13px]">
                        <div><dt className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Pemohon</dt><dd className="mt-0.5 font-semibold text-slate-900">{p.nama || '—'}</dd></div>
                        <div><dt className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Diajukan</dt><dd className="mt-0.5 font-semibold text-slate-900">{pengajuan.diajukan || '—'}</dd></div>
                        <div><dt className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Petugas</dt><dd className="mt-0.5 font-semibold text-slate-900">{pengajuan.penangan || 'Belum ditangani'}</dd></div>
                    </dl>
                </section>

                {perluCatatan && (
                    <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-900 sm:text-sm">
                        <p className="font-bold">Catatan pegawai{pengajuan.penangan ? ` (${pengajuan.penangan})` : ''}</p>
                        <p className="mt-1 leading-relaxed text-amber-800">{pengajuan.catatan}</p>
                    </div>
                )}

                <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
                    <div className="space-y-6">
                        <Kartu judul="Informasi pemohon">
                            <Daftar baris={[
                                { label: 'Nama lengkap', nilai: p.nama },
                                { label: 'NIK', nilai: p.nik },
                                { label: 'No. KK', nilai: p.no_kk },
                                { label: 'No. HP', nilai: p.no_hp },
                                { label: 'Alamat', nilai: p.alamat, lebar: true },
                            ]} />
                        </Kartu>

                        <Kartu judul="Rincian pengajuan">
                            <Daftar baris={[{ label: 'Keperluan', nilai: pengajuan.keperluan, lebar: true }, ...pengajuan.rincian]} />
                        </Kartu>

                        <DokumenPersyaratan lampiran={pengajuan.lampiran} diperiksa={diperiksa} onTandai={tandai} />

                        {pengajuan.surat && (
                            <Kartu judul="Data surat">
                                <Daftar baris={[
                                    { label: 'Nomor surat', nilai: pengajuan.surat.nomor },
                                    { label: 'Tanggal surat', nilai: pengajuan.surat.tanggal },
                                    { label: 'Penandatangan', nilai: pengajuan.surat.penandatangan, lebar: true },
                                ]} />
                            </Kartu>
                        )}
                    </div>

                    <div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
                        <PanelAksi pengajuan={pengajuan} belumDiperiksa={belumDiperiksa} />
                        <RiwayatStatus riwayat={pengajuan.riwayat} />
                    </div>
                </div>
            </EmployeeLayout>
        </>
    );
}
