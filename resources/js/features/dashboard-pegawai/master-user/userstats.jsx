import { useEffect, useState } from 'react';
import { BriefcaseBusiness, User, UserCheck, UserX } from 'lucide-react';
import CountUp from '../../../components/ui/countup';
import { persenAngka, persenTeks } from './helpers';

const KELILING = 2 * Math.PI * 42;

function Legenda({ warna, ikon: Ikon, label, jumlah, persen }) {
    return (
        <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-white" style={{ background: warna }}>
                <Ikon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
                <p className="text-xs text-white/70">{label}</p>
                <p className="text-sm font-bold leading-tight text-white">
                    {jumlah.toLocaleString('id-ID')} <span className="text-xs font-medium text-white/60">· {persen}%</span>
                </p>
            </div>
        </div>
    );
}

// Ringkasan pengguna. `statistik`: { total, warga, pegawai, aktif, nonaktif } dari MasterUserController.
// Kiri: kartu induk berisi total dan pembagian warga/pegawai. Kanan: cincin yang menunjukkan akun aktif.
export default function UserStats({ statistik: s }) {
    const persenAktif = persenAngka(s.aktif, s.total);
    const [isi, setIsi] = useState(0);
    useEffect(() => {
        const t = requestAnimationFrame(() => setIsi(persenAktif));
        return () => cancelAnimationFrame(t);
    }, [persenAktif]);

    return (
        <section aria-label="Ringkasan pengguna" className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
            <div className="relative overflow-hidden rounded-3xl bg-navy p-5 text-white shadow-sm sm:p-6">
                <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" className="pointer-events-none absolute -right-14 -top-14 h-60 w-60 text-white opacity-[0.07]" aria-hidden="true">
                    {[92, 74, 56, 38, 20].map((r) => (
                        <circle key={r} cx="100" cy="100" r={r} strokeWidth="1.5" />
                    ))}
                </svg>
                <p className="relative text-xs font-bold uppercase tracking-[0.16em] text-white/70">Total pengguna</p>
                <p className="relative mt-2 text-5xl font-extrabold leading-none tracking-[-0.03em] sm:text-6xl">
                    <CountUp to={s.total} duration={900} />
                </p>
                <p className="relative mt-1.5 text-xs text-white/70">Seluruh akun terdaftar di Praja Hub</p>

                <div className="relative mt-5 flex h-3 gap-1 overflow-hidden rounded-full bg-white/10" role="img" aria-label={`${s.warga} warga dan ${s.pegawai} pegawai dari ${s.total} akun`}>
                    <span className="bar-tumbuh h-full rounded-full bg-[#60A5FA]" style={{ width: `${persenAngka(s.warga, s.total)}%` }} />
                    <span className="bar-tumbuh h-full rounded-full bg-[#A78BFA]" style={{ width: `${persenAngka(s.pegawai, s.total)}%`, '--d': '120ms' }} />
                </div>
                <div className="relative mt-4 grid gap-3 sm:grid-cols-2">
                    <Legenda warna="#3B82F6" ikon={User} label="Warga" jumlah={s.warga} persen={persenTeks(s.warga, s.total)} />
                    <Legenda warna="#7C4DDB" ikon={BriefcaseBusiness} label="Pegawai desa" jumlah={s.pegawai} persen={persenTeks(s.pegawai, s.total)} />
                </div>
            </div>

            <div className="flex items-center gap-5 rounded-3xl border border-white bg-white/85 p-5 shadow-sm backdrop-blur sm:p-6">
                <div className="relative h-32 w-32 shrink-0" role="img" aria-label={`${persenTeks(s.aktif, s.total)} persen akun aktif`}>
                    <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                        <circle cx="50" cy="50" r="42" fill="none" stroke="#F59E0B" strokeOpacity={s.nonaktif ? 0.9 : 0.25} strokeWidth="10" />
                        <circle
                            cx="50"
                            cy="50"
                            r="42"
                            fill="none"
                            stroke="#22C55E"
                            strokeWidth="10"
                            strokeLinecap="round"
                            strokeDasharray={`${(isi / 100) * KELILING} ${KELILING}`}
                            className="transition-[stroke-dasharray] duration-1000 ease-out motion-reduce:transition-none"
                        />
                    </svg>
                    <div className="absolute inset-0 grid place-items-center text-center">
                        <div>
                            <p className="text-xl font-extrabold leading-none text-navy">{persenTeks(s.aktif, s.total)}%</p>
                            <p className="mt-0.5 text-[11px] font-semibold text-body">akun aktif</p>
                        </div>
                    </div>
                </div>
                <div className="min-w-0 space-y-3">
                    <div className="flex items-center gap-2.5">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#ECFDF3] text-[#15803D]">
                            <UserCheck className="h-[18px] w-[18px]" aria-hidden="true" />
                        </span>
                        <div>
                            <p className="text-xs text-body">Akun aktif</p>
                            <p className="text-xl font-bold leading-tight text-navy">
                                <CountUp to={s.aktif} duration={900} />
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#FFF7E6] text-[#9A5B00]">
                            <UserX className="h-[18px] w-[18px]" aria-hidden="true" />
                        </span>
                        <div>
                            <p className="text-xs text-body">Akun nonaktif</p>
                            <p className="text-xl font-bold leading-tight text-navy">
                                <CountUp to={s.nonaktif} duration={900} />
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
