import { CheckCircle2 } from 'lucide-react';
import { formatPct, formatRp, PAGU_TOTAL } from './sectordata';

export default function SourceCard({
    number,
    title,
    description,
    note,
    color,
    amount,
    disbursed,
    paguTotal = PAGU_TOTAL,
}) {
    const cairPct = (disbursed / amount) * 100;
    const share = (amount / paguTotal) * 100;

    return (
        <article className="rounded-2xl border border-line bg-white p-4 shadow-[0_2px_8px_rgba(24,50,75,0.06)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary hover:shadow-[0_24px_48px_-20px_rgba(24,50,75,0.35),0_2px_6px_rgba(24,50,75,0.06)]">
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_240px] lg:items-center lg:gap-6">
                {/* Kiri: badge sumber + info cair, headline, keterangan */}
                <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D5E5F4] bg-soft px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-navy">
                            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} aria-hidden="true" />
                            Sumber {number}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[11px] text-body">
                            <CheckCircle2 className="h-3 w-3 text-primary-dark" strokeWidth={2.2} aria-hidden="true" />
                            <span className="font-extrabold text-navy tabular-nums">{formatPct(cairPct)} cair</span>
                            <span aria-hidden="true">·</span>
                            <span>{note}</span>
                        </span>
                    </div>

                    <h3 className="mt-2.5 text-base font-bold leading-snug tracking-[-0.01em] text-navy">{title}</h3>
                    <p className="mt-1 max-w-2xl text-[13px] leading-snug text-body">{description}</p>
                </div>

                {/* Kanan: card kecil nilai kontribusi & porsi pendapatan */}
                <dl className="grid grid-cols-2 gap-2.5 rounded-xl bg-surface px-3.5 py-3 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-line">
                    <div className="lg:pb-2">
                        <dt className="text-[10px] font-bold uppercase tracking-[0.08em] text-body">Nilai Kontribusi</dt>
                        <dd className="mt-0.5 text-sm font-extrabold tracking-[-0.02em] text-navy tabular-nums">
                            {formatRp(amount)}
                        </dd>
                    </div>
                    <div className="lg:pt-2">
                        <dt className="text-[10px] font-bold uppercase tracking-[0.08em] text-body">Porsi Pendapatan</dt>
                        <dd className="mt-0.5 text-sm font-extrabold tracking-[-0.02em] text-navy tabular-nums">
                            {formatPct(share)}{' '}
                            <span className="text-[11px] font-semibold text-body">dari PAGU</span>
                        </dd>
                    </div>
                </dl>
            </div>

            {/* Progress pencairan */}
            <div className="mt-3">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px]">
                    <span className="font-semibold text-body">Progres pencairan</span>
                    <span className="font-semibold text-body tabular-nums">
                        <span className="font-extrabold text-navy">{formatRp(disbursed)}</span> dari {formatRp(amount)}
                    </span>
                </div>
                <div
                    role="progressbar"
                    aria-valuenow={Math.round(cairPct)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`Progres pencairan Sumber ${number}`}
                    className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-surface"
                >
                    <div
                        className="h-full rounded-full transition-[width] duration-700 ease-out motion-reduce:transition-none"
                        style={{ width: `${cairPct}%`, backgroundColor: color }}
                    />
                </div>
            </div>
        </article>
    );
}
