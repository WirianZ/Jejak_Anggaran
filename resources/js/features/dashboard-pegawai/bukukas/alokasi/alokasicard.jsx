import { ArrowRight, Crown, TriangleAlert } from 'lucide-react';
import { ProgressBar } from '../charts';
import { IKON_SEKTOR } from '../ikonbukukas';
import { persen, rupiah } from '../../shared/bukukasformat';

// Satu kartu sektor (ringkas). `s` = elemen dari ringkasSektor().
export default function AlokasiCard({ s, tertinggi, onDetail }) {
    const Ikon = IKON_SEKTOR[s.id];
    return (
        <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition-all duration-200 hover:border-blue-200 hover:shadow-md sm:p-4">
            <div className="flex items-start gap-2.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white shadow-xs" style={{ background: s.warna }}>
                    <Ikon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-bold tracking-tight text-slate-900">{s.nama}</h3>
                    <p className="mt-0.5 line-clamp-1 text-[11px] leading-snug text-slate-500">{s.deskripsi}</p>
                </div>
                {tertinggi && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                        <Crown className="h-2.5 w-2.5" aria-hidden="true" />Tertinggi
                    </span>
                )}
            </div>

            <dl className="mt-3 grid grid-cols-1 gap-1.5 rounded-xl border border-slate-200/70 bg-slate-50/80 p-2.5 text-xs min-[420px]:grid-cols-3">
                <div className="min-w-0"><dt className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400">Alokasi</dt><dd className="mt-0.5 truncate text-[11px] font-bold text-slate-900 tabular-nums" title={rupiah(s.total)}>{rupiah(s.total)}</dd></div>
                <div className="min-w-0"><dt className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400">Digunakan</dt><dd className="mt-0.5 truncate text-[11px] font-bold text-blue-700 tabular-nums" title={rupiah(s.digunakan)}>{rupiah(s.digunakan)}</dd></div>
                <div className="min-w-0"><dt className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400">Sisa</dt><dd className={`mt-0.5 truncate text-[11px] font-bold tabular-nums ${s.sisa < 0 ? 'text-rose-600' : 'text-emerald-700'}`} title={rupiah(s.sisa)}>{rupiah(s.sisa)}</dd></div>
            </dl>

            <div className="mt-2.5">
                <div className="mb-1 flex items-center justify-between text-[11px]">
                    <span className="text-slate-500">Penggunaan anggaran</span>
                    <strong className={`tabular-nums ${s.melebihi ? 'text-rose-600' : 'text-slate-900'}`}>{persen(s.digunakan, s.total)}</strong>
                </div>
                <ProgressBar nilai={s.persen} warna={s.warna} melebihi={s.melebihi} label={`Penggunaan anggaran ${s.nama}`} />
                {s.melebihi && (
                    <p className="mt-1 flex items-center gap-1 text-[10.5px] font-medium text-rose-600">
                        <TriangleAlert className="h-3 w-3 shrink-0" aria-hidden="true" />
                        Melebihi alokasi sebesar {rupiah(-s.sisa)}
                    </p>
                )}
            </div>

            <div className="mt-auto pt-3">
                <div className="flex justify-end border-t border-slate-100 pt-2.5">
                    <button
                        type="button"
                        onClick={() => onDetail(s.id)}
                        className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-[11px] font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30"
                    >
                        Lihat Detail<span className="sr-only"> {s.nama}</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                </div>
            </div>
        </article>
    );
}
