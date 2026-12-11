import { useState } from 'react';
import { Link, useForm } from '@inertiajs/react';
import { AlertTriangle, CheckCircle2, FileSearch, Info, MessageSquareWarning, XCircle } from 'lucide-react';
import Dialog from '../../../components/ui/dialog';
import { Kartu } from './kartu';
import PreviewSurat from './previewsurat';
import { URL_MASTER, URL_MEJA, tombolBiru, tombolMerah, tombolMerahIsi, tombolPutih } from './gaya';

// Isi tiap dialog tindakan. Nama kunci sama dengan alamat di server: /verifikasi, /perbaikan, /tolak.
const AKSI = {
    verifikasi: {
        judul: 'Setujui pengajuan',
        teks: 'Pastikan data pemohon dan dokumen sudah sesuai. Setelah disetujui, pengajuan siap dibuatkan suratnya di Master Jenis Surat.',
        tombol: 'Ya, setujui',
        kelas: tombolBiru,
        wajibCatatan: false,
    },
    perbaikan: {
        judul: 'Minta revisi',
        teks: 'Pengajuan dikembalikan ke warga untuk diperbaiki. Jelaskan bagian yang perlu direvisi.',
        tombol: 'Kirim permintaan revisi',
        kelas: tombolBiru,
        wajibCatatan: true,
        label: 'Catatan revisi untuk warga',
        contoh: ['Foto KK kurang jelas, mohon unggah ulang.', 'NIK tidak sesuai dengan dokumen.', 'Alamat belum lengkap.'],
    },
    tolak: {
        judul: 'Tolak pengajuan',
        teks: 'Pengajuan tidak dilanjutkan. Tuliskan alasan penolakan agar warga memahaminya.',
        tombol: 'Tolak pengajuan',
        kelas: tombolMerahIsi,
        wajibCatatan: true,
        label: 'Alasan penolakan',
        contoh: ['Data pemohon tidak terdaftar sebagai warga desa.', 'Dokumen persyaratan tidak valid.', 'Pengajuan ganda.'],
    },
};

function FormAksi({ aksi, pengajuan, belumDiperiksa, onSelesai }) {
    const cfg = AKSI[aksi];
    const { data, setData, post, processing, errors } = useForm({ catatan: '' });

    const kirim = (e) => {
        e.preventDefault();
        post(`${URL_MEJA}/${pengajuan.id}/${aksi}`, { preserveScroll: true, onSuccess: onSelesai });
    };

    return (
        <form onSubmit={kirim} noValidate>
            <p className="text-sm leading-relaxed text-body">{cfg.teks}</p>

            {aksi === 'verifikasi' && belumDiperiksa > 0 && (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#FDE68A] bg-[#FEF9C3] px-3.5 py-3 text-[13px] leading-relaxed text-[#854D0E]">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{belumDiperiksa} dokumen belum kamu tandai sesuai.</span>
                </div>
            )}

            {cfg.wajibCatatan && (
                <div className="mt-4">
                    <label htmlFor="catatan" className="text-[13px] font-semibold text-navy">{cfg.label}</label>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                        {cfg.contoh.map((c) => (
                            <button
                                key={c}
                                type="button"
                                onClick={() => setData('catatan', c)}
                                className="rounded-full border border-edge bg-white px-2.5 py-1 text-xs font-medium text-body transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                                {c}
                            </button>
                        ))}
                    </div>
                    <textarea
                        id="catatan"
                        rows={4}
                        maxLength={500}
                        autoFocus
                        value={data.catatan}
                        onChange={(e) => setData('catatan', e.target.value)}
                        aria-invalid={!!errors.catatan}
                        className="mt-2 w-full rounded-xl border border-edge bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-[#94A3B8] hover:border-primary focus:border-primary-dark focus:outline-none focus:ring-[3px] focus:ring-primary/30"
                        placeholder="Tulis catatan untuk warga…"
                    />
                    <div className="mt-1 flex justify-between gap-3 text-xs">
                        <span role="alert" className="font-medium text-alert">{errors.catatan}</span>
                        <span className="text-muted">{data.catatan.length}/500</span>
                    </div>
                </div>
            )}

            <div className="mt-5 grid grid-cols-2 gap-3">
                <button type="button" onClick={onSelesai} className={tombolPutih}>Batal</button>
                <button type="submit" disabled={processing} className={cfg.kelas}>{processing ? 'Memproses…' : cfg.tombol}</button>
            </div>
        </form>
    );
}

const CATATAN_STATUS = {
    diverifikasi: 'Pengajuan sudah disetujui. Pembuatan surat dilakukan di Master Jenis Surat, tab Pesanan Warga.',
    ttd: 'Surat sedang menunggu tanda tangan. Penerbitannya dilakukan di Master Jenis Surat, tab Pesanan Warga.',
};

// Tindakan pegawai: setujui, minta revisi, tolak, dan lihat preview surat.
export default function PanelAksi({ pengajuan, belumDiperiksa }) {
    const [dialog, setDialog] = useState(null);
    const [preview, setPreview] = useState(false);
    const aksi = pengajuan.aksi;
    const adaSurat = !!pengajuan.surat;

    return (
        <Kartu judul="Tindakan">
            <div className="space-y-2.5">
                {aksi.includes('verifikasi') && (
                    <button type="button" onClick={() => setDialog('verifikasi')} className={tombolBiru}>
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        Setujui pengajuan
                    </button>
                )}
                {aksi.includes('perbaikan') && (
                    <button type="button" onClick={() => setDialog('perbaikan')} className={tombolPutih}>
                        <MessageSquareWarning className="h-4 w-4" aria-hidden="true" />
                        Minta revisi
                    </button>
                )}
                {aksi.includes('tolak') && (
                    <button type="button" onClick={() => setDialog('tolak')} className={tombolMerah}>
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        Tolak pengajuan
                    </button>
                )}

                <button
                    type="button"
                    onClick={() => setPreview(true)}
                    disabled={!adaSurat}
                    title={adaSurat ? undefined : 'Surat belum dibuat'}
                    className={tombolPutih}
                >
                    <FileSearch className="h-4 w-4" aria-hidden="true" />
                    Lihat preview surat
                </button>
                {!adaSurat && <p className="text-xs leading-relaxed text-muted">Preview tersedia setelah surat dibuat di Master Jenis Surat.</p>}
            </div>

            {aksi.length === 0 && !CATATAN_STATUS[pengajuan.status] && (
                <p className="mt-4 text-[13px] leading-relaxed text-muted">Tidak ada tindakan lain pada status ini.</p>
            )}

            {CATATAN_STATUS[pengajuan.status] && (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-soft px-3.5 py-3 text-[13px] leading-relaxed text-navy">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary-dark" aria-hidden="true" />
                    <span>
                        {CATATAN_STATUS[pengajuan.status]}{' '}
                        <Link href={URL_MASTER} className="font-semibold text-cta hover:underline">Buka Master Jenis Surat</Link>
                    </span>
                </div>
            )}

            <Dialog open={!!dialog} onClose={() => setDialog(null)} judul={dialog ? AKSI[dialog].judul : ''} lebar="max-w-md">
                {dialog && <FormAksi key={dialog} aksi={dialog} pengajuan={pengajuan} belumDiperiksa={belumDiperiksa} onSelesai={() => setDialog(null)} />}
            </Dialog>

            {adaSurat && <PreviewSurat open={preview} onClose={() => setPreview(false)} url={pengajuan.surat.pdfUrl} nomor={pengajuan.surat.nomor} />}
        </Kartu>
    );
}
