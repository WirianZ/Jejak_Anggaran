import { Eye, EyeOff, MessageCircleQuestion } from 'lucide-react';
import CountUp from '../../../components/ui/countup';

function Kotak({ ikon: Ikon, chip, nilai, label, ket, warnaNilai = 'text-slate-900' }) {
    return (
        <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition-all duration-200 hover:border-blue-300 hover:shadow-md sm:p-4">
            <div className="flex items-center justify-between gap-2">
                <h3 className="truncate text-[10.5px] font-bold uppercase tracking-wider text-slate-500">{label}</h3>
                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border ${chip}`}>
                    <Ikon className="h-4 w-4" aria-hidden="true" />
                </span>
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
                <p className={`text-2xl font-extrabold leading-none tracking-tight tabular-nums ${warnaNilai}`}>
                    <CountUp to={nilai} duration={700} />
                </p>
                <span className="truncate text-[11px] font-medium text-slate-400">{ket}</span>
            </div>
        </article>
    );
}

export default function Ringkasan({ faq }) {
    const aktif = faq.filter((f) => f.tampil).length;
    return (
        <section aria-label="Ringkasan FAQ" className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-3.5">
            <Kotak
                ikon={MessageCircleQuestion}
                chip="border-blue-200/80 bg-blue-50 text-blue-600"
                nilai={faq.length}
                label="Total Pertanyaan"
                ket="semua FAQ"
            />
            <Kotak
                ikon={Eye}
                chip="border-emerald-200/80 bg-emerald-50 text-emerald-600"
                warnaNilai="text-emerald-600"
                nilai={aktif}
                label="FAQ Tampil"
                ket="terlihat warga"
            />
            <Kotak
                ikon={EyeOff}
                chip="border-slate-200/80 bg-slate-50 text-slate-500"
                warnaNilai="text-slate-600"
                nilai={faq.length - aktif}
                label="FAQ Sembunyi"
                ket="hanya admin"
            />
        </section>
    );
}
