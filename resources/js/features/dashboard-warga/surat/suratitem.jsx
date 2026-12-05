import Svg from '../../../components/ui/icon';
import SuratStepper from './suratstepper';
import { STATUS, tanggalIndo } from './suratdata';

// Satu kartu surat: ikon (kiri), kode/nama/keperluan, status + tanggal di pojok kanan atas, tahapan, dan tombol unduh.
export default function SuratItem({ surat }) {
    const st = STATUS[surat.status];
    const terbit = surat.status === 'terbit';

    return (
        <li className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
            <div className="flex items-start gap-4">
                {/* Kiri: ikon surat */}
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ring-1 ${st.kelas}`} aria-hidden="true">
                    <Svg><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></Svg>
                </span>

                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                        <div className="min-w-0">
                            <p className="font-mono text-xs font-semibold text-cta">{surat.kode}</p>
                            <h3 className="mt-1 text-[15px] font-bold text-navy">{surat.nama}</h3>
                        </div>

                        {/* Kanan atas: status, tanggal tepat di bawahnya */}
                        <div className="flex shrink-0 flex-col items-end gap-1.5">
                            <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ${st.kelas}`}>{st.label}</span>
                            <time dateTime={surat.tanggal} className="text-xs font-medium text-muted">
                                {tanggalIndo(surat.tanggal)}
                            </time>
                        </div>
                    </div>

                    <p className="mt-2 text-[13px]">
                        <span className="text-muted">Keperluan </span>
                        <span className="font-medium text-navy">{surat.keperluan}</span>
                    </p>
                </div>
            </div>

            <SuratStepper status={surat.status} />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-muted">
                    {terbit ? 'Surat sudah terbit dan siap diunduh.' : 'Unduhan tersedia setelah surat terbit.'}
                </p>
                {terbit ? (
                    // TODO(backend): sambungkan ke rute unduh berkas PDF surat.
                    <a
                        href={`/surat/${surat.kode}/unduh`}
                        download
                        className="inline-flex h-10 items-center gap-2 rounded-xl border border-cta bg-cta px-4 text-sm font-semibold text-white transition-colors hover:border-cta-hover hover:bg-cta-hover focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                        <Svg className="h-4 w-4"><path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 20h14" /></Svg>
                        Unduh Surat
                    </a>
                ) : (
                    <button type="button" disabled className="inline-flex h-10 cursor-not-allowed items-center gap-2 rounded-xl border border-[#E2E8F0] bg-surface px-4 text-sm font-semibold text-[#94A3B8]">
                        <Svg className="h-4 w-4"><path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 20h14" /></Svg>
                        Unduh Surat
                    </button>
                )}
            </div>
        </li>
    );
}