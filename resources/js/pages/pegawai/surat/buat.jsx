import { Head, Link, router, useForm } from '@inertiajs/react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import SuratStatusBadge from '../../../features/dashboard-pegawai/shared/suratstatus';
import { Pesan } from '../../../features/dashboard-pegawai/jenis-surat/bagian';

const input =
    'mt-1.5 h-11 w-full rounded-xl border border-edge bg-white px-3.5 text-sm text-navy placeholder:text-[#94A3B8] hover:border-primary focus:border-primary-dark focus:outline-none focus:ring-[3px] focus:ring-primary/30';
const tombolBiru =
    'inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-cta bg-cta px-5 text-sm font-semibold text-white transition-colors hover:border-cta-hover hover:bg-cta-hover focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60';
const tombolPutih =
    'inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-edge bg-white px-5 text-sm font-semibold text-navy transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary';

function Isian({ id, label, errors, children }) {
    return (
        <div>
            <label htmlFor={id} className="text-[13px] font-semibold text-navy">{label}</label>
            {children}
            <p role="alert" className="mt-1 min-h-4 text-xs font-medium text-alert">{errors[id]}</p>
        </div>
    );
}

// Isi data surat (nomor, tanggal, penandatangan). Setelah disimpan status menjadi "Menunggu TTD",
// PDF dicetak untuk ditandatangani, lalu surat diterbitkan dari halaman detail.
export default function BuatSurat({ pengajuan, form, sudahAda, pdfUrl, dariMaster, dasar, daftarUrl }) {
    const { data, setData, post, processing, errors } = useForm(form);
    const judulMenu = dariMaster ? 'Master Jenis Surat' : 'Manajemen Surat';

    const terbitkan = () => {
        const yakin = window.confirm('Pastikan surat sudah dicetak dan ditandatangani. Setelah diterbitkan, data surat tidak dapat diubah lagi. Terbitkan sekarang?');
        if (yakin) router.post(`${dasar}/terbitkan`);
    };

    const kirim = (e) => {
        e.preventDefault();
        post(`${dasar}/buat-surat`, { preserveScroll: true });
    };

    return (
        <>
            <Head title={`Buat Surat ${pengajuan.nomor} - ${judulMenu}`} />
            <EmployeeLayout aktif={dariMaster ? 'master-jenis-surat' : 'surat'} judul={judulMenu}>
                <Link href={dariMaster ? daftarUrl : dasar} className="inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-cta hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    {dariMaster ? 'Kembali ke Pesanan Warga' : 'Kembali ke detail pengajuan'}
                </Link>

                <Pesan />

                <section className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-5 shadow-sm sm:flex-row sm:items-start sm:justify-between sm:p-6">
                    <div className="min-w-0">
                        <p className="font-mono text-xs font-semibold text-cta">{pengajuan.nomor}</p>
                        <h1 className="mt-1 text-xl font-bold tracking-[-0.01em] text-navy">{sudahAda ? 'Ubah data surat' : 'Buat surat'}: {pengajuan.jenis}</h1>
                        <p className="mt-1 text-[13px] text-muted">Pemohon: {pengajuan.pemohon}</p>
                    </div>
                    <SuratStatusBadge status={pengajuan.status} />
                </section>

                <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
                    <form onSubmit={kirim} noValidate className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
                        <h2 className="text-base font-bold text-navy">Data surat</h2>
                        <div className="mt-4 grid gap-x-5 sm:grid-cols-2">
                            <Isian id="nomor_surat" label="Nomor surat" errors={errors}>
                                <input id="nomor_surat" className={input} value={data.nomor_surat} onChange={(e) => setData('nomor_surat', e.target.value)} aria-invalid={!!errors.nomor_surat} maxLength={50} />
                            </Isian>
                            <Isian id="tanggal_surat" label="Tanggal surat" errors={errors}>
                                <input id="tanggal_surat" type="date" className={input} value={data.tanggal_surat} onChange={(e) => setData('tanggal_surat', e.target.value)} aria-invalid={!!errors.tanggal_surat} />
                            </Isian>
                            <Isian id="penandatangan_nama" label="Nama penandatangan" errors={errors}>
                                <input id="penandatangan_nama" className={input} value={data.penandatangan_nama} onChange={(e) => setData('penandatangan_nama', e.target.value)} aria-invalid={!!errors.penandatangan_nama} maxLength={150} />
                            </Isian>
                            <Isian id="penandatangan_jabatan" label="Jabatan penandatangan" errors={errors}>
                                <input id="penandatangan_jabatan" className={input} value={data.penandatangan_jabatan} onChange={(e) => setData('penandatangan_jabatan', e.target.value)} aria-invalid={!!errors.penandatangan_jabatan} maxLength={100} />
                            </Isian>
                        </div>

                        <div className="mt-2 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                            {pdfUrl && (
                                <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className={tombolPutih}>
                                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                                    Buka PDF
                                </a>
                            )}
                            <button type="submit" disabled={processing} className={sudahAda && dariMaster ? tombolPutih : tombolBiru}>
                                {processing ? 'Menyimpan…' : sudahAda ? 'Simpan perubahan' : 'Simpan dan buat surat'}
                            </button>
                            {dariMaster && sudahAda && pengajuan.status === 'ttd' && (
                                <button type="button" onClick={terbitkan} className={tombolBiru}>Terbitkan surat</button>
                            )}
                        </div>
                    </form>

                    <section className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
                        <h2 className="text-base font-bold text-navy">Isi dari pengajuan</h2>
                        <p className="mt-1 text-[13px] leading-relaxed text-muted">Data ini otomatis masuk ke surat. Koreksi lewat permintaan perbaikan ke warga, bukan di sini.</p>
                        <dl className="mt-4 space-y-3 text-sm">
                            {[{ label: 'Keperluan', nilai: pengajuan.keperluan }, ...pengajuan.rincian].map((b) => (
                                <div key={b.label}>
                                    <dt className="text-[13px] text-muted">{b.label}</dt>
                                    <dd className="mt-0.5 break-words font-medium text-navy">{b.nilai || '—'}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>
                </div>
            </EmployeeLayout>
        </>
    );
}
