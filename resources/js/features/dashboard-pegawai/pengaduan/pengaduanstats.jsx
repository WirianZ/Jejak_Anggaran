import { CircleCheck, Inbox, Loader, Megaphone, Search } from 'lucide-react';
import CountUp from '../../../components/ui/countup';

function Kartu({ label, nilai, ikon: Ikon, chip, warnaNilai = 'text-slate-900', ket }) {
    return (
        <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:border-blue-300 hover:shadow-md">
            <div className="flex items-center justify-between gap-2">
                <h3 className="truncate text-[11px] font-bold uppercase tracking-wider text-slate-500">{label}</h3>
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl border ${chip}`}>
                    <Ikon className="h-4 w-4" aria-hidden="true" />
                </span>
            </div>
            <div className="mt-2.5 flex items-baseline gap-1.5">
                <p className={`text-2xl font-extrabold leading-none tracking-tight tabular-nums ${warnaNilai}`}>
                    <CountUp to={nilai} duration={800} />
                </p>
                <span className="text-[11px] font-medium text-slate-400">{ket}</span>
            </div>
        </article>
    );
}

// Lima kartu ringkasan. Dihitung dari laporan AKTIF + ARSIP agar angka total tidak turun saat diarsipkan.
export default function PengaduanStats({ semua }) {
    const n = (...st) => semua.filter((p) => st.includes(p.status)).length;
    return (
        <section aria-label="Ringkasan pengaduan" className="grid grid-cols-1 gap-3 min-[460px]:grid-cols-2 sm:gap-3.5 lg:grid-cols-3 xl:grid-cols-5">
            <Kartu label="Total Laporan" nilai={semua.length} ket="masuk" ikon={Inbox} chip="border-slate-200/80 bg-slate-50 text-slate-600" />
            <Kartu label="Laporan Baru" nilai={n('baru')} ket="antrean" ikon={Megaphone} warnaNilai="text-blue-600" chip="border-blue-200/80 bg-blue-50 text-blue-600" />
            <Kartu label="Diselidiki" nilai={n('diselidiki')} ket="laporan" ikon={Search} warnaNilai="text-amber-600" chip="border-amber-200/80 bg-amber-50 text-amber-600" />
            <Kartu label="Diproses" nilai={n('diproses')} ket="laporan" ikon={Loader} warnaNilai="text-violet-600" chip="border-violet-200/80 bg-violet-50 text-violet-600" />
            <Kartu label="Selesai" nilai={n('selesai')} ket="tuntas" ikon={CircleCheck} warnaNilai="text-emerald-600" chip="border-emerald-200/80 bg-emerald-50 text-emerald-600" />
        </section>
    );
}
