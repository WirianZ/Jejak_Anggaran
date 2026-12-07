import { useState } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { AlertCircle, ArrowLeft, CheckCircle2, ExternalLink, FileText, Paperclip } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import Dialog from '../../../components/ui/dialog';
import SuratStatusBadge from '../../../features/dashboard-pegawai/shared/suratstatus';

const URL_DAFTAR = '/dashboard/pegawai/manajemen-surat';

const tombolDasar =
    'inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border px-5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60';
const tombolBiru = `${tombolDasar} border-cta bg-cta text-white hover:border-cta-hover hover:bg-cta-hover focus-visible:ring-primary`;
const tombolPutih = `${tombolDasar} border-edge bg-white text-navy hover:border-primary hover:bg-surface focus-visible:ring-primary`;
const tombolMerah = `${tombolDasar} border-[#C92A44] bg-white text-[#C92A44] hover:bg-[#FDF3F4] focus-visible:ring-[#C92A44]`;

// Isi dialog tiap tindakan. wajibCatatan = pegawai harus menulis alasan untuk warga.
const AKSI = {
    verifikasi: {
        judul: 'Verifikasi pengajuan',
        teks: 'Pastikan data dan lampiran sudah sesuai. Setelah diverifikasi, pengajuan siap dibuatkan suratnya.',
        tombol: 'Ya, verifikasi',
        kelasTombol: tombolBiru,
        wajibCatatan: false,
    },
    perbaikan: {
        judul: 'Minta perbaikan',
        teks: 'Pengajuan dikembalikan ke warga. Jelaskan bagian mana yang perlu diperbaiki.',
        tombol: 'Kirim permintaan',
        kelasTombol: tombolBiru,
        wajibCatatan: true,
    },
    terbitkan: {
        judul: 'Terbitkan surat',
        teks: 'Pastikan surat sudah dicetak dan ditandatangani. Setelah diterbitkan, status menjadi Terbit dan data surat tidak dapat diubah lagi.',
        tombol: 'Ya, terbitkan',
        kelasTombol: tombolBiru,
        wajibCatatan: false,
    },
    tolak: {
        judul: 'Tolak pengajuan',
        teks: 'Pengajuan tidak dilanjutkan. Tuliskan alasan penolakan agar warga memahaminya.',
        tombol: 'Tolak pengajuan',
        kelasTombol: `${tombolDasar} border-[#C92A44] bg-[#C92A44] text-white hover:bg-[#A8203A] focus-visible:ring-[#C92A44]`,
        wajibCatatan: true,
    },
};

function Kartu({ judul, children }) {
    return (
        <section className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-base font-bold text-navy">{judul}</h2>
            <div className="mt-4">{children}</div>
        </section>
    );
}

function Daftar({ baris }) {
    return (
        <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
            {baris.map((b) => (
                <div key={b.label}>
                    <dt className="text-[13px] text-muted">{b.label}</dt>
                    <dd className="mt-0.5 break-words font-medium text-navy">{b.nilai || '—'}</dd>
                </div>
            ))}
        </dl>
    );
}

function FormAksi({ aksi, pengajuan, onSelesai }) {
    const cfg = AKSI[aksi];
    const { data, setData, post, processing, errors } = useForm({ catatan: '' });

    const kirim = (e) => {
        e.preventDefault();
        post(`${URL_DAFTAR}/${pengajuan.id}/${aksi}`, { preserveScroll: true, onSuccess: onSelesai });
    };

    return (
        <form onSubmit={kirim} noValidate>
            <p className="text-sm leading-relaxed text-body">{cfg.teks}</p>

            {cfg.wajibCatatan && (
                <div className="mt-4">
                    <label htmlFor="catatan" className="text-[13px] font-semibold text-navy">Catatan untuk warga</label>
                    <textarea
                        id="catatan"
                        rows={4}
                        maxLength={500}
                        autoFocus
                        value={data.catatan}
                        onChange={(e) => setData('catatan', e.target.value)}
                        aria-invalid={!!errors.catatan}
                        className="mt-1.5 w-full rounded-xl border border-edge bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-[#94A3B8] hover:border-primary focus:border-primary-dark focus:outline-none focus:ring-[3px] focus:ring-primary/30"
                        placeholder="Contoh: Foto KK kurang jelas, mohon unggah ulang."
                    />
                    <div className="mt-1 flex justify-between gap-3 text-xs">
                        <span role="alert" className="font-medium text-alert">{errors.catatan}</span>
                        <span className="text-muted">{data.catatan.length}/500</span>
                    </div>
                </div>
            )}

            <div className="mt-5 grid grid-cols-2 gap-3">
                <button type="button" onClick={onSelesai} className={tombolPutih}>Batal</button>
                <button type="submit" disabled={processing} className={cfg.kelasTombol}>{processing ? 'Memproses…' : cfg.tombol}</button>
            </div>
        </form>
    );
}

export default function DetailSurat({ pengajuan }) {
    const { props } = usePage();
    const flash = props.flash ?? {};
    const [dialog, setDialog] = useState(null);
    const aksi = pengajuan.aksi;
    const p = pengajuan.pemohonDetail;
    const adaTindakan = aksi.length > 0 || ['diverifikasi', 'ttd', 'terbit'].includes(pengajuan.status);
    const urlBuat = `${URL_DAFTAR}/${pengajuan.id}/buat-surat`;
    const perluCatatan = ['perbaikan', 'ditolak'].includes(pengajuan.status) && pengajuan.catatan;

    return (
        <>
            <Head title={`${pengajuan.nomor} - Manajemen Surat`} />
            <EmployeeLayout aktif="surat" judul="Manajemen Surat">
                <Link href={URL_DAFTAR} className="inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-cta hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Kembali ke daftar
                </Link>

                {flash.sukses && (
                    <div role="status" className="flex items-start gap-3 rounded-xl border border-[#A6E5C0] bg-[#ECFDF3] px-4 py-3 text-sm text-[#14532D]">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                        <span>{flash.sukses}</span>
                    </div>
                )}
                {flash.galat && (
                    <div role="alert" className="flex items-start gap-3 rounded-xl border border-[#F3CBD1] bg-[#FDF3F4] px-4 py-3 text-sm text-[#7F2A36]">
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                        <span>{flash.galat}</span>
                    </div>
                )}

                <section className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-5 shadow-sm sm:flex-row sm:items-start sm:justify-between sm:p-6">
                    <div className="min-w-0">
                        <p className="font-mono text-xs font-semibold text-cta">{pengajuan.nomor}</p>
                        <h1 className="mt-1 text-xl font-bold tracking-[-0.01em] text-navy">{pengajuan.jenis}</h1>
                        <p className="mt-1 text-[13px] text-muted">Diajukan {pengajuan.diajukan}</p>
                    </div>
                    <SuratStatusBadge status={pengajuan.status} />
                </section>

                {perluCatatan && (
                    <div className="rounded-xl border border-[#FED7AA] bg-[#FFF7ED] px-4 py-3 text-sm text-[#7C2D12]">
                        <p className="font-semibold">Catatan pegawai{pengajuan.penangan ? ` (${pengajuan.penangan})` : ''}</p>
                        <p className="mt-1 leading-relaxed">{pengajuan.catatan}</p>
                    </div>
                )}

                <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
                    <div className="space-y-6">
                        <Kartu judul="Data pemohon">
                            <Daftar baris={[
                                { label: 'Nama lengkap', nilai: p.nama },
                                { label: 'NIK', nilai: p.nik },
                                { label: 'No. KK', nilai: p.no_kk },
                                { label: 'No. HP', nilai: p.no_hp },
                                { label: 'Alamat', nilai: p.alamat },
                            ]} />
                        </Kartu>

                        <Kartu judul="Rincian pengajuan">
                            <Daftar baris={[{ label: 'Keperluan', nilai: pengajuan.keperluan }, ...pengajuan.rincian]} />
                        </Kartu>

                        {pengajuan.surat && (
                            <Kartu judul="Data surat">
                                <Daftar baris={[
                                    { label: 'Nomor surat', nilai: pengajuan.surat.nomor },
                                    { label: 'Tanggal surat', nilai: pengajuan.surat.tanggal },
                                    { label: 'Penandatangan', nilai: pengajuan.surat.penandatangan },
                                ]} />
                            </Kartu>
                        )}

                        <Kartu judul="Lampiran">
                            {pengajuan.lampiran.length ? (
                                <ul className="divide-y divide-line rounded-xl border border-line">
                                    {pengajuan.lampiran.map((l) => (
                                        <li key={l.id} className="flex items-center gap-3 px-4 py-3 text-sm">
                                            <Paperclip className="h-4 w-4 shrink-0 text-[#7C8CA0]" aria-hidden="true" />
                                            <span className="min-w-0 flex-1 truncate font-medium text-navy">{l.nama}</span>
                                            <span className="shrink-0 rounded-full bg-surface px-2 py-0.5 text-[11px] font-semibold uppercase text-muted ring-1 ring-line">{l.jenis}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="rounded-xl bg-surface px-4 py-3 text-[13px] leading-relaxed text-muted">
                                    Belum ada lampiran. Berkas KTP dan KK akan tampil di sini setelah form pengajuan warga mendukung unggah dokumen.
                                </p>
                            )}
                        </Kartu>
                    </div>

                    <div className="space-y-6">
                        <Kartu judul="Tindakan">
                            {adaTindakan ? (
                                <div className="space-y-2.5">
                                    {aksi.includes('verifikasi') && <button type="button" onClick={() => setDialog('verifikasi')} className={tombolBiru}>Verifikasi pengajuan</button>}
                                    {pengajuan.status === 'diverifikasi' && (
                                        pengajuan.templateTersedia ? (
                                            <Link href={urlBuat} className={tombolBiru}>
                                                <FileText className="h-4 w-4" aria-hidden="true" />
                                                Buat surat
                                            </Link>
                                        ) : (
                                            <button type="button" disabled title="Template surat untuk jenis ini belum tersedia" className={tombolBiru}>
                                                <FileText className="h-4 w-4" aria-hidden="true" />
                                                Buat surat (belum tersedia)
                                            </button>
                                        )
                                    )}
                                    {pengajuan.surat && ['ttd', 'terbit'].includes(pengajuan.status) && (
                                        <a href={pengajuan.surat.pdfUrl} target="_blank" rel="noopener noreferrer" className={pengajuan.status === 'ttd' ? tombolPutih : tombolBiru}>
                                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                                            Buka PDF surat
                                        </a>
                                    )}
                                    {pengajuan.status === 'ttd' && (
                                        <>
                                            <Link href={urlBuat} className={tombolPutih}>Ubah data surat</Link>
                                            <button type="button" onClick={() => setDialog('terbitkan')} className={tombolBiru}>Terbitkan surat</button>
                                        </>
                                    )}
                                    {aksi.includes('perbaikan') && <button type="button" onClick={() => setDialog('perbaikan')} className={tombolPutih}>Minta perbaikan</button>}
                                    {aksi.includes('tolak') && <button type="button" onClick={() => setDialog('tolak')} className={tombolMerah}>Tolak pengajuan</button>}
                                </div>
                            ) : (
                                <p className="text-[13px] leading-relaxed text-muted">Tidak ada tindakan yang tersedia pada status ini.</p>
                            )}
                        </Kartu>

                        <Kartu judul="Riwayat status">
                            <ol className="space-y-4">
                                {pengajuan.riwayat.map((r) => (
                                    <li key={r.id} className="relative border-l-2 border-line pl-4">
                                        <span className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-cta" aria-hidden="true" />
                                        <SuratStatusBadge status={r.status} />
                                        <p className="mt-1.5 text-xs text-muted">{r.waktu}{r.oleh ? ` · ${r.oleh}` : ''}</p>
                                        {r.catatan && <p className="mt-1 text-[13px] leading-relaxed text-body">{r.catatan}</p>}
                                    </li>
                                ))}
                            </ol>
                        </Kartu>
                    </div>
                </div>

                <Dialog open={!!dialog} onClose={() => setDialog(null)} judul={dialog ? AKSI[dialog].judul : ''} lebar="max-w-md">
                    {dialog && <FormAksi key={dialog} aksi={dialog} pengajuan={pengajuan} onSelesai={() => setDialog(null)} />}
                </Dialog>
            </EmployeeLayout>
        </>
    );
}
