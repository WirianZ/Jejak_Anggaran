import { Map, Users } from 'lucide-react';
import CountUp from '../../../components/ui/countup';

function Kotak({ ikon: Ikon, chip, label, nilai, ket, warnaNilai = 'text-slate-900' }) {
    return (
        <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition-all duration-200 hover:border-blue-300 hover:shadow-md sm:p-4">
            <div className="flex items-center justify-between gap-2">
                <h3 className="truncate text-[10.5px] font-bold uppercase tracking-wider text-slate-500">{label}</h3>
                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border ${chip}`}>
                    <Ikon className="h-4 w-4" aria-hidden="true" />
                </span>
            </div>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <p className={`text-2xl font-extrabold leading-none tracking-tight tabular-nums ${warnaNilai}`}>
                    <CountUp to={nilai} duration={700} />
                </p>
                <span className="text-[11px] font-medium text-slate-400">{ket}</span>
            </div>
        </article>
    );
}

export default function Ringkasan({ dusun }) {
    const adaKepala = dusun.filter((d) => d.kepala).length;
    const kosong = dusun.length - adaKepala;
    return (
        <section aria-label="Ringkasan wilayah dusun" className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
            <Kotak
                ikon={Map}
                chip="border-blue-200/80 bg-blue-50 text-blue-600"
                label="Total Dusun"
                nilai={dusun.length}
                ket="dusun terdaftar di Desa Sukamaju"
            />
            <Kotak
                ikon={Users}
                chip={kosong ? 'border-amber-200/80 bg-amber-50 text-amber-600' : 'border-emerald-200/80 bg-emerald-50 text-emerald-600'}
                warnaNilai={kosong ? 'text-amber-600' : 'text-emerald-600'}
                label="Kepala Dusun Terisi"
                nilai={adaKepala}
                ket={kosong ? `${kosong} dusun belum memiliki kepala dusun` : 'semua dusun sudah memiliki kepala dusun'}
            />
        </section>
    );
}
