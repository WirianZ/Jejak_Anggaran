import { BarChart3 } from 'lucide-react';
import CountUp from '../../../components/ui/countup';
import { ikonPeta, panel } from './konstanta';

export default function StatistikPenduduk({ dusun }) {
    return (
        <section className={`${panel} space-y-3 p-5`}>
            <div className="flex items-center gap-3">
                <span className={ikonPeta}><BarChart3 className="h-5 w-5" aria-hidden="true" /></span>
                <div><h2 className="font-bold text-navy">Statistik Penduduk</h2><p className="text-xs text-body">Rekap per 30 Nov 2026</p></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
                {[[dusun.penduduk.jiwa, 'Jiwa'], [dusun.penduduk.kk, 'Kartu keluarga']].map(([n, l]) => (
                    <div key={l} className="rounded-xl bg-[#ECF6F3] px-4 py-3 ring-1 ring-[#CFE8E1]"><p className="text-2xl font-extrabold text-navy"><CountUp to={n} duration={900} /></p><p className="text-xs text-body">{l}</p></div>
                ))}
            </div>
        </section>
    );
}
