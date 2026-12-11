import { useState } from 'react';
import Svg from '../../../components/ui/icon';
import SummaryCard from './summarycard';
import SuratItem from './suratitem';
import AjukanSuratModal from './ajukansuratmodal';

// Section 1 dashboard warga: ringkasan permohonan + daftar dokumen surat.
// surat: array dari server (lihat bentuknya di suratdata.js).
export default function SuratSection({ surat: suratAwal }) {
    const [saring, setSaring] = useState('semua');
    const [daftar, setDaftar] = useState(suratAwal);
    const [modal, setModal] = useState(false);
    const surat = daftar;
    const tambah = (baru) => { setDaftar((d) => [baru, ...d]); setSaring('semua'); };

    const diproses = surat.filter((s) => s.status !== 'terbit').length;
    const selesai = surat.length - diproses;
    const tampil = surat.filter((s) => (saring === 'proses' ? s.status !== 'terbit' : saring === 'selesai' ? s.status === 'terbit' : true));
    const alih = (nilai) => setSaring((now) => (now === nilai ? 'semua' : nilai));

    return (
        <div className="space-y-5">
            <section aria-label="Ringkasan permohonan" className="grid gap-3 sm:grid-cols-3">
                <SummaryCard
                    nilai={surat.length}
                    label="Permohonan Aktif"
                    keterangan="Seluruh permohonan Anda"
                    warna="bg-[#EAF2FF] text-cta"
                    aktif={saring === 'semua'}
                    onClick={() => setSaring('semua')}
                    ikon={<Svg><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></Svg>}
                />
                <SummaryCard
                    nilai={diproses}
                    label="Sedang Diproses"
                    keterangan="Menunggu verifikasi atau TTD"
                    warna="bg-[#FFF7E6] text-[#9A5B00]"
                    aktif={saring === 'proses'}
                    onClick={() => alih('proses')}
                    ikon={<Svg><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></Svg>}
                />
                <SummaryCard
                    nilai={selesai}
                    label="Telah Selesai"
                    keterangan="Surat sudah terbit"
                    warna="bg-[#ECFDF3] text-[#15803D]"
                    aktif={saring === 'selesai'}
                    onClick={() => alih('selesai')}
                    ikon={<Svg><circle cx="12" cy="12" r="8.5" /><path d="M8.5 12.3l2.4 2.4 4.6-5" /></Svg>}
                />
            </section>

            <section id="dokumen-surat" aria-labelledby="judul-dokumen" className="scroll-mt-20">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 id="judul-dokumen" className="text-lg font-bold text-navy">Dokumen Surat Anda</h2>
                        <p className="text-[13px] text-muted">{tampil.length} dokumen</p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setModal(true)}
                        className="inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-cta bg-cta px-6 text-[15px] font-bold text-white shadow-[0_10px_22px_-10px_rgba(30,91,184,0.7)] transition-colors hover:border-cta-hover hover:bg-cta-hover focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2 sm:w-auto"
                    >
                        <Svg className="h-5 w-5"><path d="M12 5v14M5 12h14" /></Svg>
                        Ajukan Surat Mandiri
                    </button>
                </div>

                {tampil.length ? (
                    <ul className="space-y-2.5">
                        {tampil.map((s) => (
                            <SuratItem key={s.kode} surat={s} />
                        ))}
                    </ul>
                ) : (
                    <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white p-8 text-center text-sm text-muted">
                        Belum ada dokumen pada kategori ini.
                    </div>
                )}
            </section>

            <AjukanSuratModal open={modal} onClose={() => setModal(false)} onSubmitted={tambah} nomorBerikut={daftar.length + 1} />
        </div>
    );
}