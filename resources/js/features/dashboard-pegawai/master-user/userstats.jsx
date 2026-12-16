import { useEffect, useState } from 'react';
import { BriefcaseBusiness, User, UserCheck, UserX, Users } from 'lucide-react';
import CountUp from '../../../components/ui/countup';
import { persenAngka, persenTeks } from './helpers';

const KELILING = 2 * Math.PI * 42;

function Legenda({ chip, ikon: Ikon, label, jumlah, persen }) {
    return (
        <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2">
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border ${chip}`}>
                <Ikon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
                <p className="text-[11px] font-medium text-slate-500">{label}</p>
                <p className="text-sm font-extrabold leading-tight text-slate-900 tabular-nums">
                    {jumlah.toLocaleString('id-ID')} <span className="text-[11px] font-semibold text-slate-400">· {persen}%</span>
                </p>
            </div>
        </div>
    );
}

// Ringkasan pengguna. `statistik`: { total, warga, pegawai, aktif, nonaktif } dari MasterUserController.
export default function UserStats({ statistik: s }) {
    const persenAktif = persenAngka(s.aktif, s.total);
    const [isi, setIsi] = useState(0);
    useEffect(() => {
        const t = requestAnimationFrame(() => setIsi(persenAktif));
        return () => cancelAnimationFrame(t);
    }, [persenAktif]);

    return (
        <section aria-label="Ringkasan pengguna" className="grid gap-3.5 sm:gap-4 lg:grid-cols-[1.5fr_1fr]">
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Total Pengguna</p>
                        <div className="mt-1.5 flex items-baseline gap-2">
                            <p className="text-3xl font-extrabold leading-none tracking-tight text-slate-900 tabular-nums">
                                <CountUp to={s.total} duration={800} />
                            </p>
                            <span className="text-xs font-medium text-slate-400">akun terdaftar</span>
                        </div>
                    </div>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-blue-200/80 bg-blue-50 text-blue-600">
                        <Users className="h-4 w-4" aria-hidden="true" />
                    </span>
                </div>

                <div className="mt-4 flex h-2.5 gap-1 overflow-hidden rounded-full bg-slate-100" role="img" aria-label={`${s.warga} warga dan ${s.pegawai} pegawai dari ${s.total} akun`}>
                    <span className="bar-tumbuh h-full rounded-full bg-blue-600" style={{ width: `${persenAngka(s.warga, s.total)}%` }} />
                    <span className="bar-tumbuh h-full rounded-full bg-violet-500" style={{ width: `${persenAngka(s.pegawai, s.total)}%`, '--d': '120ms' }} />
                </div>

                <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                    <Legenda chip="border-blue-200/80 bg-blue-50 text-blue-600" ikon={User} label="Warga" jumlah={s.warga} persen={persenTeks(s.warga, s.total)} />
                    <Legenda chip="border-violet-200/80 bg-violet-50 text-violet-600" ikon={BriefcaseBusiness} label="Pegawai desa" jumlah={s.pegawai} persen={persenTeks(s.pegawai, s.total)} />
                </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:gap-5 sm:p-5">
                <div className="relative h-24 w-24 shrink-0 sm:h-28 sm:w-28" role="img" aria-label={`${persenTeks(s.aktif, s.total)} persen akun aktif`}>
                    <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                        <circle cx="50" cy="50" r="42" fill="none" stroke="#F59E0B" strokeOpacity={s.nonaktif ? 0.85 : 0.2} strokeWidth="10" />
                        <circle
                            cx="50"
                            cy="50"
                            r="42"
                            fill="none"
                            stroke="#10B981"
                            strokeWidth="10"
                            strokeLinecap="round"
                            strokeDasharray={`${(isi / 100) * KELILING} ${KELILING}`}
                            className="transition-[stroke-dasharray] duration-1000 ease-out motion-reduce:transition-none"
                        />
                    </svg>
                    <div className="absolute inset-0 grid place-items-center text-center">
                        <div>
                            <p className="text-lg font-extrabold leading-none text-slate-900 tabular-nums">{persenTeks(s.aktif, s.total)}%</p>
                            <p className="mt-0.5 text-[10px] font-semibold text-slate-400">aktif</p>
                        </div>
                    </div>
                </div>

                <div className="min-w-0 flex-1 space-y-2.5">
                    <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200/70 bg-emerald-50/50 px-3 py-2">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-emerald-100 text-emerald-700">
                            <UserCheck className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                            <p className="text-[11px] font-medium text-emerald-700">Akun aktif</p>
                            <p className="text-lg font-extrabold leading-tight text-slate-900 tabular-nums">
                                <CountUp to={s.aktif} duration={800} />
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2.5 rounded-xl border border-amber-200/70 bg-amber-50/50 px-3 py-2">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-amber-100 text-amber-700">
                            <UserX className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                            <p className="text-[11px] font-medium text-amber-700">Akun nonaktif</p>
                            <p className="text-lg font-extrabold leading-tight text-slate-900 tabular-nums">
                                <CountUp to={s.nonaktif} duration={800} />
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
