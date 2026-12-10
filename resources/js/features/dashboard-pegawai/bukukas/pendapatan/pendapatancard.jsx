import { ArrowRight } from 'lucide-react';
import { ProgressBar } from '../charts';
import { IKON_SUMBER } from '../ikonbukukas';
import { persen, rupiah } from '../../shared/bukukasformat';

// Satu kartu sumber pendapatan. `s` = elemen dari ringkasSumber().
export default function PendapatanCard({ s, onDetail }) {
    const Ikon = IKON_SUMBER[s.id];
    return (
        <article className="flex flex-col rounded-2xl border border-line bg-white p-5 shadow-sm">
            <div className="flex items-start gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white" style={{ background: s.warna }}><Ikon className="h-5 w-5" aria-hidden="true" /></span>
                <div className="min-w-0 flex-1">
                    <h3 className="text-base font-bold leading-snug text-navy">{s.nama}</h3>
                    <p className="mt-0.5 text-[13px] leading-snug text-body">{s.deskripsi}</p>
                </div>
            </div>
            <dl className="mt-4 grid grid-cols-3 gap-2 text-[13px]">
                <div><dt className="text-xs text-muted">Direncanakan</dt><dd className="mt-0.5 font-bold text-navy">{rupiah(s.rencana)}</dd></div>
                <div><dt className="text-xs text-muted">Diterima</dt><dd className="mt-0.5 font-bold text-navy">{rupiah(s.diterima)}</dd></div>
                <div><dt className="text-xs text-muted">Belum diterima</dt><dd className="mt-0.5 font-bold text-navy">{rupiah(s.belum)}</dd></div>
            </dl>
            <div className="mt-4">
                <div className="mb-1.5 flex items-center justify-between text-xs"><span className="text-muted">Pencairan</span><strong className="text-navy">{persen(s.diterima, s.rencana)}</strong></div>
                <ProgressBar nilai={s.pencairan} warna={s.warna} label={`Pencairan ${s.nama}`} />
            </div>
            <p className="mt-3 text-xs text-body">Kontribusi terhadap total pendapatan diterima: <strong className="text-navy">{s.kontribusi.toFixed(1).replace('.', ',')}%</strong></p>
            <button type="button" onClick={() => onDetail(s.id)} className="mt-4 inline-flex h-10 items-center justify-center gap-2 self-start rounded-xl border border-edge bg-white px-4 text-sm font-semibold text-navy transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary">
                Detail<span className="sr-only"> {s.nama}</span><ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
        </article>
    );
}
