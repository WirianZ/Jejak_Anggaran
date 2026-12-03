import { useState } from 'react';
import Svg from '../../../components/ui/icon';
import SummaryCard from './summarycard';
import SuratItem from './suratitem';

// Section 1 dashboard warga: ringkasan permohonan + daftar dokumen surat.
// surat: array dari server (lihat bentuknya di suratdata.js).
export default function SuratSection({ surat }) {
    const [saring, setSaring] = useState('semua');

    const diproses = surat.filter((s) => s.status !== 'terbit').length;
    const selesai = surat.length - diproses;
    const tampil = surat.filter((s) => (saring === 'proses' ? s.status !== 'terbit' : saring === 'selesai' ? s.status === 'terbit' : true));
    const alih = (nilai) => setSaring((now) => (now === nilai ? 'semua' : nilai));

    return (
        <div className="space-y-5">
            <section aria-label="Ringkasan permohonan" className="grid gap-4 sm:grid-cols-3">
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

            <section aria-labelledby="judul-dokumen">
                <div className="mb-3 flex items-baseline justify-between gap-3">
                    <h2 id="judul-dokumen" className="text-lg font-bold text-navy">Dokumen Surat Anda</h2>
                    <span className="text-[13px] text-muted">{tampil.length} dokumen</span>
                </div>

                {tampil.length ? (
                    <ul className="space-y-3">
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
        </div>
    );
}