import { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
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

    // Dokumen yang sudah ditandai "sesuai" oleh pegawai (hanya di layar, belum disimpan ke server).
    const [diperiksa, setDiperiksa] = useState(() => new Set());
    const tandai = (id) =>
        setDiperiksa((lama) => {
            const baru = new Set(lama);
            baru.has(id) ? baru.delete(id) : baru.add(id);
            return baru;
        });
    const belumDiperiksa = pengajuan.lampiran.filter((l) => !diperiksa.has(l.id)).length;

    return (
        <>
            <Head title={`${pengajuan.nomor} - Meja Kerja Surat`} />
            <EmployeeLayout aktif="surat" judul="Meja Kerja Surat">
                <Link href={URL_MEJA} className="inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-cta hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Kembali ke daftar pengajuan
                </Link>

                <Pesan />

                <section className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0">
                            <p className="font-mono text-xs font-semibold text-cta">{pengajuan.nomor}</p>
                            <h1 className="mt-1 text-xl font-bold tracking-[-0.01em] text-navy">{pengajuan.jenis}</h1>
                        </div>
                        <SuratStatusBadge status={pengajuan.status} />
                    </div>
                    <dl className="mt-4 grid gap-x-6 gap-y-3 border-t border-line pt-4 text-sm sm:grid-cols-3">
                        <div><dt className="text-[13px] text-muted">Pemohon</dt><dd className="mt-0.5 font-medium text-navy">{p.nama || '—'}</dd></div>
                        <div><dt className="text-[13px] text-muted">Diajukan</dt><dd className="mt-0.5 font-medium text-navy">{pengajuan.diajukan || '—'}</dd></div>
                        <div><dt className="text-[13px] text-muted">Petugas</dt><dd className="mt-0.5 font-medium text-navy">{pengajuan.penangan || 'Belum ditangani'}</dd></div>
                    </dl>
                </section>

                {perluCatatan && (
                    <div className="rounded-xl border border-[#FED7AA] bg-[#FFF7ED] px-4 py-3 text-sm text-[#7C2D12]">
                        <p className="font-semibold">Catatan pegawai{pengajuan.penangan ? ` (${pengajuan.penangan})` : ''}</p>
                        <p className="mt-1 leading-relaxed">{pengajuan.catatan}</p>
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
