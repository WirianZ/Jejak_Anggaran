import { useState } from 'react';
import Svg from '../../../components/ui/icon';
import SummaryCard from './summarycard';
import SuratItem from './suratitem';
import AjukanSuratModal from './ajukansuratmodal';

// Section 1 dashboard warga: ringkasan permohonan + daftar dokumen surat.
// surat: array dari server (lihat bentuknya di suratdata.js).
export default function SuratSection({ surat, jenisSurat }) {
    const [saring, setSaring] = useState('semua');
    const [modal, setModal] = useState(false);

    const diproses = surat.filter((s) => s.status !== 'terbit').length;
    const selesai = surat.length - diproses;
    const tampil = surat.filter((s) => (saring === 'proses' ? s.status !== 'terbit' : saring === 'selesai' ? s.status === 'terbit' : true));
    const alih = (nilai) => setSaring((now) => (now === nilai ? 'semua' : nilai));

    return (
        <div className="space-y-5 sm:space-y-6">
            <section aria-label="Ringkasan permohonan" className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                <SummaryCard
                    nilai={surat.length}
                    label="Permohonan Aktif"
                    keterangan="Seluruh permohonan Anda"
                    warna="border border-blue-200/70 bg-blue-50 text-blue-600"
                    aktif={saring === 'semua'}
                    onClick={() => setSaring('semua')}
                    ikon={<Svg className="h-[18px] w-[18px]"><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></Svg>}
                />
                <SummaryCard
                    nilai={diproses}
                    label="Sedang Diproses"
                    keterangan="Menunggu verifikasi atau TTD"
                    warna="border border-amber-200/70 bg-amber-50 text-amber-600"
                    aktif={saring === 'proses'}
                    onClick={() => alih('proses')}
                    ikon={<Svg className="h-[18px] w-[18px]"><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></Svg>}
                />
                <SummaryCard
                    nilai={selesai}
                    label="Telah Selesai"
                    keterangan="Surat sudah terbit"
                    warna="border border-emerald-200/70 bg-emerald-50 text-emerald-600"
                    aktif={saring === 'selesai'}
                    onClick={() => alih('selesai')}
                    ikon={<Svg className="h-[18px] w-[18px]"><circle cx="12" cy="12" r="8.5" /><path d="M8.5 12.3l2.4 2.4 4.6-5" /></Svg>}
                />
            </section>

            <section id="dokumen-surat" aria-labelledby="judul-dokumen" className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
                <div className="mb-4 flex flex-col gap-3 border-b border-slate-100 pb-4 sm:mb-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                        <h2 id="judul-dokumen" className="text-base font-bold tracking-tight text-slate-900">Dokumen Surat Anda</h2>
                        <p className="mt-0.5 text-xs text-slate-500">Menampilkan {tampil.length} dokumen pada kategori ini.</p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setModal(true)}
                        className="inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/40 focus-visible:ring-offset-2 sm:h-10 sm:w-auto"
                    >
                        <Svg className="h-4 w-4"><path d="M12 5v14M5 12h14" /></Svg>
                        Ajukan Surat Mandiri
                    </button>
                </div>

                {tampil.length ? (
                    <ul className="space-y-3">
                        {tampil.map((s) => (
                            <SuratItem key={s.kode} surat={s} />
                        ))}
                    </ul>
                ) : (
                    <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-6 text-center sm:p-10">
                        <p className="text-sm font-semibold text-slate-700">Belum ada dokumen pada kategori ini</p>
                        <p className="mt-1 text-xs text-slate-500">Klik tombol Ajukan Surat Mandiri untuk membuat permohonan baru.</p>
                    </div>
                )}
            </section>

            <AjukanSuratModal open={modal} onClose={() => setModal(false)} jenisSurat={jenisSurat} />
        </div>
    );
}