import { ArrowRight } from 'lucide-react';
import { ProgressBar } from '../charts';
import { IKON_SUMBER } from '../ikonbukukas';
import { persen, rupiah } from '../../shared/bukukasformat';

// Satu kartu sumber pendapatan (ringkas). `s` = elemen dari ringkasSumber().
export default function PendapatanCard({ s, onDetail }) {
    const Ikon = IKON_SUMBER[s.id];
    return (
        <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition-all duration-200 hover:border-blue-200 hover:shadow-md sm:p-4">
            <div className="flex items-start gap-2.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white shadow-xs" style={{ background: s.warna }}>
                    <Ikon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                    <h3 className="truncate text-[13.5px] font-bold leading-snug tracking-tight text-slate-900">{s.nama}</h3>
                    <p className="mt-0.5 line-clamp-1 text-[11px] leading-snug text-slate-500">{s.deskripsi}</p>
                </div>
            </div>

            <dl className="mt-3 grid grid-cols-1 gap-1.5 rounded-xl border border-slate-200/70 bg-slate-50/80 p-2.5 text-xs min-[380px]:grid-cols-3">
                <div className="min-w-0"><dt className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400">Target</dt><dd className="mt-0.5 truncate text-[10.5px] font-bold text-slate-900 tabular-nums" title={rupiah(s.rencana)}>{rupiah(s.rencana)}</dd></div>
                <div className="min-w-0"><dt className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400">Diterima</dt><dd className="mt-0.5 truncate text-[10.5px] font-bold text-emerald-700 tabular-nums" title={rupiah(s.diterima)}>{rupiah(s.diterima)}</dd></div>
                <div className="min-w-0"><dt className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400">Belum</dt><dd className="mt-0.5 truncate text-[10.5px] font-bold text-orange-700 tabular-nums" title={rupiah(s.belum)}>{rupiah(s.belum)}</dd></div>
            </dl>

            <div className="mt-2.5">
                <div className="mb-1 flex items-center justify-between text-[11px]">
                    <span className="text-slate-500">Pencairan</span>
                    <strong className="text-slate-900 tabular-nums">{persen(s.diterima, s.rencana)}</strong>
                </div>
                <ProgressBar nilai={s.pencairan} warna={s.warna} label={`Pencairan ${s.nama}`} />
            </div>

            <p className="mt-2 text-[10.5px] text-slate-500">
                Kontribusi: <strong className="font-semibold text-slate-900 tabular-nums">{s.kontribusi.toFixed(1).replace('.', ',')}%</strong>
            </p>

            <div className="mt-auto pt-3">
                <div className="flex justify-end border-t border-slate-100 pt-2.5">
                    <button
                        type="button"
                        onClick={() => onDetail(s.id)}
                        className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-[11px] font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30"
                    >
                        Detail<span className="sr-only"> {s.nama}</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                </div>
            </div>
        </article>
    );
}
