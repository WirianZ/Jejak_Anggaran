import { BriefcaseBusiness, User, UserCheck, UserX, Users } from 'lucide-react';
import CountUp from '../../../components/ui/countup';
import { persenAngka, persenTeks } from './helpers';

function Kartu({ label, jumlah, keterangan, ikon: Ikon, warnaIkon, warnaBatang, persen, unggulan = false, className = '' }) {
    return (
        <div
            className={`relative overflow-hidden rounded-2xl border p-4 shadow-sm sm:p-5 ${
                unggulan ? 'border-transparent bg-linear-to-br from-cta to-[#1E4FD6] text-white' : 'border-line bg-white'
            } ${className}`}
        >
            {unggulan && <span className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/10" aria-hidden="true" />}
            <div className="relative flex items-center gap-2.5">
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${unggulan ? 'bg-white/20 text-white' : warnaIkon}`}>
                    <Ikon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className={`text-sm font-semibold leading-tight ${unggulan ? 'text-white' : 'text-navy'}`}>{label}</p>
            </div>
            <p className={`relative mt-3 text-3xl font-bold leading-none tracking-[-0.02em] ${unggulan ? 'text-white' : 'text-navy'}`}>
                <CountUp to={jumlah} duration={900} />
            </p>
            {typeof persen === 'number' && (
                <div className="relative mt-3 h-1.5 overflow-hidden rounded-full bg-surface" aria-hidden="true">
                    <div className={`h-full rounded-full ${warnaBatang}`} style={{ width: `${persen}%` }} />
                </div>
            )}
            <p className={`relative mt-2 text-xs ${unggulan ? 'text-white/80' : 'text-body'}`}>{keterangan}</p>
        </div>
    );
}

// Lima kartu statistik. `statistik`: { total, warga, pegawai, aktif, nonaktif } dari MasterUserController.
export default function UserStats({ statistik: s }) {
    return (
        <section aria-label="Ringkasan pengguna" className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-5">
            <Kartu unggulan className="sm:col-span-2 xl:col-span-1" label="Total Pengguna" jumlah={s.total} ikon={Users} keterangan="Seluruh akun terdaftar" />
            <Kartu
                label="Total Warga"
                jumlah={s.warga}
                ikon={User}
                warnaIkon="bg-[#EAF2FF] text-cta"
                warnaBatang="bg-cta"
                persen={persenAngka(s.warga, s.total)}
                keterangan={`${persenTeks(s.warga, s.total)}% dari seluruh akun`}
            />
            <Kartu
                label="Total Pegawai"
                jumlah={s.pegawai}
                ikon={BriefcaseBusiness}
                warnaIkon="bg-[#F1ECFE] text-[#5B33C4]"
                warnaBatang="bg-[#5B33C4]"
                persen={persenAngka(s.pegawai, s.total)}
                keterangan={`${persenTeks(s.pegawai, s.total)}% dari seluruh akun`}
            />
            <Kartu
                label="Akun Aktif"
                jumlah={s.aktif}
                ikon={UserCheck}
                warnaIkon="bg-[#ECFDF3] text-[#15803D]"
                warnaBatang="bg-[#22C55E]"
                persen={persenAngka(s.aktif, s.total)}
                keterangan={`${persenTeks(s.aktif, s.total)}% dari seluruh akun`}
            />
            <Kartu
                label="Akun Nonaktif"
                jumlah={s.nonaktif}
                ikon={UserX}
                warnaIkon="bg-[#FFF7E6] text-[#9A5B00]"
                warnaBatang="bg-[#F59E0B]"
                persen={persenAngka(s.nonaktif, s.total)}
                keterangan={`${persenTeks(s.nonaktif, s.total)}% dari seluruh akun`}
            />
        </section>
    );
}
