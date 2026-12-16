import Svg from '../../../components/ui/icon';
import SuratStepper from './suratstepper';
import { STATUS, tanggalRingkas as pecah } from './suratdata';

const tanggalRingkas = (iso) => pecah(iso).join(' ');
const ikonUnduh = <path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 20h14" />;

// Kartu surat ringkas: satu baris di desktop (identitas | tahapan | status+tanggal | unduh), bertumpuk di ponsel.
export default function SuratItem({ surat }) {
    const st = STATUS[surat.status] ?? { label: surat.status, kelas: 'bg-slate-50 text-slate-600 ring-slate-200' };
    const terbit = surat.status === 'terbit';

    return (
        <li className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5 transition-colors hover:border-blue-200 hover:bg-white sm:p-4">
            <div className="grid gap-3.5 lg:grid-cols-[minmax(0,1fr)_270px_auto] lg:items-center lg:gap-5">
                <div className="flex min-w-0 flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between lg:items-center">
                    <div className="flex min-w-0 flex-1 items-start gap-3 sm:items-center">
                        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ring-1 ${st.kelas}`} aria-hidden="true">
                            <Svg className="h-[18px] w-[18px]"><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></Svg>
                        </span>
                        <div className="min-w-0 flex-1">
                            <p className="break-all font-mono text-[11px] font-semibold text-blue-600">{surat.kode}</p>
                            <h3 className="break-words text-sm font-bold leading-snug text-slate-900">{surat.nama}</h3>
                            <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">Keperluan: <span className="font-medium text-slate-700">{surat.keperluan}</span></p>
                        </div>
                    </div>
                    {/* Ponsel & tablet kecil: status + tanggal tidak menekan judul surat */}
                    <div className="flex shrink-0 flex-wrap items-center gap-2 pl-[52px] sm:flex-col sm:items-end sm:gap-1 sm:pl-0 lg:hidden">
                        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${st.kelas}`}>{st.label}</span>
                        <time dateTime={surat.tanggal} className="text-[11px] text-slate-500 tabular-nums">{tanggalRingkas(surat.tanggal)}</time>
                    </div>
                </div>

                <div className="border-t border-slate-200/70 pt-3 lg:border-t-0 lg:pt-0">
                    <SuratStepper status={surat.status} />
                </div>

                <div className="flex items-center justify-end gap-4">
                    <div className="hidden flex-col items-end gap-1 lg:flex">
                        <span className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${st.kelas}`}>{st.label}</span>
                        <time dateTime={surat.tanggal} className="text-[11px] text-slate-500 tabular-nums">{tanggalRingkas(surat.tanggal)}</time>
                    </div>
                    {terbit ? (
                        // TODO(backend): sambungkan ke rute unduh berkas PDF surat.
                        <a href={`/surat/${surat.kode}/unduh`} download className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-emerald-700 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-emerald-300 focus-visible:ring-offset-2 sm:h-9 sm:w-auto sm:px-3.5">
                            <Svg className="h-4 w-4">{ikonUnduh}</Svg>Unduh
                        </a>
                    ) : (
                        <button type="button" disabled title="Tersedia setelah surat terbit" className="inline-flex h-10 w-full cursor-not-allowed items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-400 sm:h-9 sm:w-auto sm:px-3.5">
                            <Svg className="h-4 w-4">{ikonUnduh}</Svg>Unduh
                        </button>
                    )}
                </div>
            </div>
        </li>
    );
}