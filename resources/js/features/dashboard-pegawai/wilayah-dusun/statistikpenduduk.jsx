import { BarChart3 } from 'lucide-react';
import { kartu } from '../jenis-surat/bagian';
import { ikonKotak } from './konstanta';

export default function StatistikPenduduk({ dusun }) {
    return (
        <section className={`${kartu} space-y-3`}>
            <div className="flex items-center gap-3">
                <span className={ikonKotak}><BarChart3 className="h-5 w-5" aria-hidden="true" /></span>
                <div><h2 className="font-bold text-navy">Statistik Penduduk</h2><p className="text-xs text-muted">Rekap per 30 Nov 2026</p></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
                {[[dusun.penduduk.jiwa, 'Jiwa'], [dusun.penduduk.kk, 'Kartu keluarga']].map(([n, l]) => (
                    <div key={l} className="rounded-xl bg-surface px-4 py-3"><p className="text-2xl font-bold text-navy">{n}</p><p className="text-xs text-muted">{l}</p></div>
                ))}
            </div>
        </section>
    );
}