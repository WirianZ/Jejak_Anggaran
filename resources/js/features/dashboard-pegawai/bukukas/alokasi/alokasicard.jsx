import { ArrowRight, Crown, TriangleAlert } from 'lucide-react';
import { ProgressBar } from '../charts';
import { IKON_SEKTOR } from '../ikonbukukas';
import { persen, rupiah } from '../../shared/bukukasformat';

// Satu kartu sektor. `s` = elemen dari ringkasSektor().
export default function AlokasiCard({ s, tertinggi, onDetail }) {
    const Ikon = IKON_SEKTOR[s.id];
    return (
        <article className="flex flex-col rounded-2xl border border-line bg-white p-5 shadow-sm">
            <div className="flex items-start gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white" style={{ background: s.warna }}><Ikon className="h-5 w-5" aria-hidden="true" /></span>
                <div className="min-w-0 flex-1">
                    <h3 className="text-base font-bold text-navy">{s.nama}</h3>
                    <p className="mt-0.5 text-[13px] leading-snug text-body">{s.deskripsi}</p>
                </div>
                {tertinggi && <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FEF3C7] px-2 py-1 text-[11px] font-semibold text-[#92400E] ring-1 ring-[#FDE68A]"><Crown className="h-3 w-3" aria-hidden="true" />Tertinggi</span>}
            </div>

            <dl className="mt-4 grid grid-cols-3 gap-2 text-[13px]">
                <div><dt className="text-xs text-muted">Dialokasikan</dt><dd className="mt-0.5 font-bold text-navy">{rupiah(s.total)}</dd></div>
                <div><dt className="text-xs text-muted">Digunakan</dt><dd className="mt-0.5 font-bold text-navy">{rupiah(s.digunakan)}</dd></div>
                <div><dt className="text-xs text-muted">Sisa</dt><dd className={`mt-0.5 font-bold ${s.sisa < 0 ? 'text-alert' : 'text-navy'}`}>{rupiah(s.sisa)}</dd></div>
            </dl>

            <div className="mt-4">
                <div className="mb-1.5 flex items-center justify-between text-xs"><span className="text-muted">Penggunaan anggaran</span><strong className={s.melebihi ? 'text-alert' : 'text-navy'}>{persen(s.digunakan, s.total)}</strong></div>
                <ProgressBar nilai={s.persen} warna={s.warna} melebihi={s.melebihi} label={`Penggunaan anggaran ${s.nama}`} />
                {s.melebihi && <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-alert"><TriangleAlert className="h-3.5 w-3.5" aria-hidden="true" />Melebihi alokasi sebesar {rupiah(-s.sisa)}</p>}
            </div>

            <button type="button" onClick={() => onDetail(s.id)} className="mt-5 inline-flex h-10 items-center justify-center gap-2 self-start rounded-xl border border-edge bg-white px-4 text-sm font-semibold text-navy transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary">
                Lihat Detail<span className="sr-only"> {s.nama}</span><ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
        </article>
    );
}
