import Svg from '../../../components/ui/icon';
import SuratStepper from './suratstepper';
import { STATUS, tanggalRingkas as pecah } from './suratdata';

const tanggalRingkas = (iso) => pecah(iso).join(' ');
const ikonUnduh = <path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 20h14" />;

// Kartu surat ringkas: satu baris di desktop (identitas | tahapan | status+tanggal | unduh), bertumpuk di ponsel.
export default function SuratItem({ surat }) {
    const st = STATUS[surat.status];
    const terbit = surat.status === 'terbit';

    return (
        <li className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 shadow-sm">
            <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_260px_auto] md:items-center md:gap-5">
                <div className="flex min-w-0 items-center gap-3">
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ring-1 ${st.kelas}`} aria-hidden="true">
                        <Svg className="h-[18px] w-[18px]"><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></Svg>
                    </span>
                    <div className="min-w-0 flex-1">
                        <p className="font-mono text-[11px] font-semibold text-cta">{surat.kode}</p>
                        <h3 className="truncate text-sm font-bold text-navy">{surat.nama}</h3>
                        <p className="truncate text-xs text-muted">Keperluan: <span className="font-medium text-navy">{surat.keperluan}</span></p>
                    </div>
                    {/* Ponsel: status + tanggal di kanan atas */}
                    <div className="flex shrink-0 flex-col items-end gap-1 md:hidden">
                        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${st.kelas}`}>{st.label}</span>
                        <time dateTime={surat.tanggal} className="text-[11px] text-muted">{tanggalRingkas(surat.tanggal)}</time>
                    </div>
                </div>

                <SuratStepper status={surat.status} />

                <div className="flex items-center justify-between gap-4 md:justify-end">
                    <div className="hidden flex-col items-end gap-1 md:flex">
                        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${st.kelas}`}>{st.label}</span>
                        <time dateTime={surat.tanggal} className="text-[11px] text-muted">{tanggalRingkas(surat.tanggal)}</time>
                    </div>
                    {terbit ? (
                        // TODO(backend): sambungkan ke rute unduh berkas PDF surat.
                        <a href={`/surat/${surat.kode}/unduh`} download className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-cta bg-cta px-3.5 text-[13px] font-semibold text-white transition-colors hover:border-cta-hover hover:bg-cta-hover focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2 md:w-auto">
                            <Svg className="h-4 w-4">{ikonUnduh}</Svg>Unduh
                        </a>
                    ) : (
                        <button type="button" disabled title="Tersedia setelah surat terbit" className="inline-flex h-9 w-full cursor-not-allowed items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-surface px-3.5 text-[13px] font-semibold text-[#94A3B8] md:w-auto">
                            <Svg className="h-4 w-4">{ikonUnduh}</Svg>Unduh
                        </button>
                    )}
                </div>
            </div>
        </li>
    );
}