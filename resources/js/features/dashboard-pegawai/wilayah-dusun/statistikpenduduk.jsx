import { BarChart3 } from 'lucide-react';
import CountUp from '../../../components/ui/countup';

export default function StatistikPenduduk({ dusun }) {
    return (
        <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-blue-100 bg-blue-50 text-blue-600">
                    <BarChart3 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                    <h2 className="text-sm font-bold text-slate-900">Statistik Penduduk</h2>
                    <p className="text-[11px] text-slate-400">Rekap per 30 Nov 2026</p>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
                {[[dusun.penduduk.jiwa, 'Jiwa'], [dusun.penduduk.kk, 'Kartu keluarga']].map(([n, l]) => (
                    <div key={l} className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2.5">
                        <p className="text-xl font-extrabold leading-tight text-slate-900 tabular-nums">
                            <CountUp to={n} duration={800} />
                        </p>
                        <p className="mt-0.5 text-[11px] font-medium text-slate-500">{l}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
