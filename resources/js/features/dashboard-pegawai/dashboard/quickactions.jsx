import { Link } from '@inertiajs/react';
import { ChevronRight, CircleHelp, FileSearch, Files, Landmark, Map, Users } from 'lucide-react';
import { panel } from './gaya';

const BASE = '/dashboard/pegawai';

// Pintasan ke halaman yang paling sering dibuka. "Proses Pengajuan" membuka Manajemen Surat yang sudah
// disaring ke pengajuan baru, dan menampilkan jumlah yang menunggu.
export default function QuickActions({ menunggu = 0 }) {
    const item = [
        { label: 'Proses Pengajuan', ket: 'Verifikasi surat warga', href: `${BASE}/manajemen-surat?status=diajukan`, ikon: FileSearch, lencana: menunggu },
        { label: 'Jenis Surat', ket: 'Kelola layanan surat', href: `${BASE}/master-jenis-surat`, ikon: Files },
        { label: 'Master User', ket: 'Akun warga dan pegawai', href: `${BASE}/master-user`, ikon: Users },
        { label: 'Wilayah Dusun', ket: 'Dusun, RT, dan RW', href: `${BASE}/wilayah-dusun`, ikon: Map },
        { label: 'Profil Desa', ket: 'Identitas dan pemerintahan', href: `${BASE}/profil-desa`, ikon: Landmark },
        { label: 'FAQ', ket: 'Pertanyaan umum warga', href: `${BASE}/faq`, ikon: CircleHelp },
    ];

    return (
        <section aria-label="Pintasan" className={`${panel} flex flex-col p-4 sm:p-5`}>
            <div className="border-b border-slate-100 pb-3">
                <h2 className="text-[15px] font-bold tracking-tight text-slate-900">Pintasan Cepat</h2>
                <p className="mt-0.5 text-xs text-slate-500">Akses langsung ke menu pengelolaan utama.</p>
            </div>
            <ul className="mt-4 grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {item.map(({ label, ket, href, ikon: Ikon, lencana }) => (
                    <li key={label}>
                        <Link
                            href={href}
                            className="group flex h-full min-h-[54px] items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/60 p-2.5 transition-all duration-150 hover:border-blue-300 hover:bg-blue-50/50 hover:shadow-xs motion-safe:hover:-translate-y-0.5 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30"
                        >
                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-slate-200/80 bg-white text-blue-600 shadow-2xs transition-colors group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">
                                <Ikon className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                            </span>
                            <span className="min-w-0 flex-1">
                                <span className="block truncate text-[13px] font-semibold text-slate-900">{label}</span>
                                <span className="block truncate text-[11px] text-slate-500">{ket}</span>
                            </span>
                            {lencana > 0 ? (
                                <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800 tabular-nums" aria-label={`${lencana} menunggu`}>
                                    {lencana > 99 ? '99+' : lencana}
                                </span>
                            ) : (
                                <ChevronRight className="h-4 w-4 shrink-0 text-slate-300 transition-colors group-hover:text-blue-600" aria-hidden="true" />
                            )}
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
