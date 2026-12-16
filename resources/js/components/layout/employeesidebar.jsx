import { useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { ExternalLink, Landmark, X } from 'lucide-react';
import Avatar from '../ui/avatar';
import { SLOGAN } from './brand';
import { MENU_PEGAWAI, kelompokkanMenu } from '../../features/dashboard-pegawai/menu';

export const LEBAR_SIDEBAR = '16rem';
export const LEBAR_SIDEBAR_RINGKAS = '4.5rem';

const KELOMPOK = kelompokkanMenu(MENU_PEGAWAI);

// Lencana angka (mis. jumlah surat menunggu). Di mode ringkas menempel di pojok ikon.
function Lencana({ jumlah, aktif, ringkas }) {
    if (!jumlah) return null;
    const teks = jumlah > 99 ? '99+' : jumlah;
    const warna = aktif
        ? 'bg-white text-blue-700'
        : 'bg-amber-100 text-amber-800';

    return (
        <span
            className={
                ringkas
                    ? `absolute -right-1 -top-1 grid h-[17px] min-w-[17px] place-items-center rounded-full px-1 text-[9px] font-bold leading-none ring-2 ring-white tabular-nums ${warna}`
                    : `ml-auto grid h-5 min-w-5 shrink-0 place-items-center rounded-full px-1.5 text-[10px] font-bold leading-none tabular-nums ${warna}`
            }
            aria-label={`${jumlah} menunggu`}
        >
            {teks}
        </span>
    );
}

function KartuPegawai({ pegawai, ringkas, onPilih, className = '' }) {
    const nama = pegawai?.nama ?? 'Pegawai';
    const peran = pegawai?.jabatan ?? pegawai?.role ?? 'Pegawai Desa';

    if (ringkas) {
        return (
            <Link
                href="/profile"
                title={`${nama} — Lihat profil`}
                aria-label={`${nama} — Lihat profil`}
                className={`grid place-items-center rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm transition-colors hover:border-blue-200 hover:bg-blue-50/40 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30 ${className}`}
            >
                <Avatar nama={nama} foto={pegawai?.foto} className="h-10 w-10 text-xs ring-2 ring-slate-100" />
            </Link>
        );
    }

    return (
        <Link
            href="/profile"
            onClick={onPilih}
            className={`group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition-colors hover:border-blue-200 hover:bg-blue-50/30 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30 ${className}`}
        >
            <Avatar nama={nama} foto={pegawai?.foto} className="h-10 w-10 shrink-0 text-xs ring-2 ring-slate-100" />
            <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-bold leading-tight text-slate-900 group-hover:text-blue-700">
                    {nama}
                </p>
                <p className="mt-0.5 truncate text-[10px] font-bold uppercase tracking-wider text-blue-600">
                    {peran}
                </p>
            </div>
        </Link>
    );
}

function ItemMenu({ m, aktif, ringkas, lencana, onPilih }) {
    const Ikon = m.ikon;
    const dasar = `group relative flex items-center rounded-xl text-xs transition-all duration-150 ${
        ringkas ? 'mx-auto h-10 w-10 justify-center' : 'min-h-[38px] gap-2.5 px-3 py-2'
    }`;

    const isi = (
        <>
            <span className={`relative grid shrink-0 place-items-center ${ringkas ? 'h-full w-full' : 'h-4 w-4'}`}>
                <Ikon
                    className={`h-4 w-4 transition-colors ${
                        !m.siap
                            ? 'text-slate-300'
                            : aktif
                            ? 'text-white'
                            : 'text-slate-400 group-hover:text-blue-600'
                    }`}
                    strokeWidth={aktif ? 2.1 : 1.9}
                    aria-hidden="true"
                />
                {ringkas && <Lencana jumlah={lencana} aktif={aktif} ringkas />}
            </span>
            {!ringkas && <span className="truncate">{m.label}</span>}
            {!ringkas && !m.siap && (
                <span className="ml-auto shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
                    Segera
                </span>
            )}
            {!ringkas && m.siap && <Lencana jumlah={lencana} aktif={aktif} ringkas={false} />}
        </>
    );

    if (!m.siap) {
        return (
            <li>
                <span
                    aria-disabled="true"
                    title={`${m.label} (segera hadir)`}
                    className={`${dasar} cursor-not-allowed font-semibold text-slate-400`}
                >
                    {isi}
                    {ringkas && <span className="sr-only">{m.label} (segera hadir)</span>}
                </span>
            </li>
        );
    }

    return (
        <li>
            <Link
                href={m.href}
                onClick={onPilih}
                title={ringkas ? m.label : undefined}
                aria-current={aktif ? 'page' : undefined}
                className={`${dasar} focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/35 ${
                    aktif
                        ? 'bg-blue-600 font-bold text-white shadow-sm shadow-blue-600/20'
                        : 'font-semibold text-slate-700 hover:bg-slate-50 hover:text-blue-700'
                }`}
            >
                {isi}
                {ringkas && <span className="sr-only">{m.label}</span>}
            </Link>
        </li>
    );
}

// Daftar kelompok menu (dipakai kartu navigasi desktop & drawer mobile).
function DaftarGrup({ aktif, lencana, ringkas, onPilih }) {
    return (
        <>
            {KELOMPOK.map((g, i) => (
                <div key={g.grup} className={i > 0 ? (ringkas ? 'border-t border-slate-100 pt-2.5' : 'mt-4') : ''}>
                    {!ringkas && (
                        <p className="mb-1.5 px-2.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                            {g.grup}
                        </p>
                    )}
                    <ul className="space-y-1">
                        {g.menu.map((m) => (
                            <ItemMenu
                                key={m.id}
                                m={m}
                                aktif={m.id === aktif}
                                ringkas={ringkas}
                                lencana={lencana?.[m.id]}
                                onPilih={onPilih}
                            />
                        ))}
                    </ul>
                </div>
            ))}
        </>
    );
}

function FooterSidebar({ ringkas, onPilih }) {
    return (
        <div className="mt-3 border-t border-slate-100 pt-3">
            <Link
                href="/"
                onClick={onPilih}
                title={ringkas ? 'Portal Publik' : undefined}
                className={`group flex items-center rounded-xl text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-blue-700 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/35 ${
                    ringkas ? 'mx-auto h-10 w-10 justify-center' : 'min-h-[38px] gap-2.5 px-3 py-2'
                }`}
            >
                <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-blue-600" aria-hidden="true" />
                {!ringkas && <span className="truncate">Portal Publik</span>}
                {ringkas && <span className="sr-only">Portal Publik</span>}
            </Link>
            {!ringkas && (
                <p className="mt-2 truncate px-3 text-[10px] font-medium text-slate-400">
                    {SLOGAN} · PrajaHub © {new Date().getFullYear()}
                </p>
            )}
        </div>
    );
}

export default function EmployeeSidebar({ aktif, lencana, pegawai, ringkas, drawerBuka, onTutupDrawer }) {
    // Drawer mobile: Esc menutup, halaman di belakang tidak ikut bergulir.
    useEffect(() => {
        if (!drawerBuka) return;
        const onKey = (e) => e.key === 'Escape' && onTutupDrawer();
        document.addEventListener('keydown', onKey);
        const awal = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = awal;
        };
    }, [drawerBuka, onTutupDrawer]);

    const nama = pegawai?.nama ?? 'Pegawai';
    const peran = pegawai?.jabatan ?? pegawai?.role ?? 'Pegawai Desa';

    return (
        <>
            {/* Mobile & tablet (< lg): kartu profil ringkas + bar pill menu horizontal seperti referensi website-desa */}
            <div className="space-y-3 lg:hidden">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                    <Link href="/profile" className="flex min-w-0 items-center gap-3">
                        <Avatar nama={nama} foto={pegawai?.foto} className="h-9 w-9 shrink-0 text-xs ring-2 ring-slate-100" />
                        <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-slate-900">{nama}</p>
                            <p className="truncate text-[10px] font-bold uppercase tracking-wider text-blue-600">{peran}</p>
                        </div>
                    </Link>
                    <span className="shrink-0 rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-[10px] font-bold text-slate-500">
                        Menu Cepat
                    </span>
                </div>

                <nav aria-label="Menu cepat pegawai" className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {MENU_PEGAWAI.map((m) => {
                        const Ikon = m.ikon;
                        const isActive = m.id === aktif;
                        const jumlah = lencana?.[m.id] ?? 0;

                        if (!m.siap) {
                            return (
                                <span
                                    key={m.id}
                                    aria-disabled="true"
                                    className="inline-flex shrink-0 cursor-not-allowed items-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-400"
                                >
                                    <Ikon className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>{m.label}</span>
                                </span>
                            );
                        }

                        return (
                            <Link
                                key={m.id}
                                href={m.href}
                                aria-current={isActive ? 'page' : undefined}
                                className={`inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border px-3.5 text-xs font-bold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30 ${
                                    isActive
                                        ? 'border-blue-600 bg-blue-600 text-white shadow-sm shadow-blue-600/20'
                                        : 'border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-slate-50 hover:text-blue-700'
                                }`}
                            >
                                <Ikon className={`h-3.5 w-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} aria-hidden="true" />
                                <span>{m.label}</span>
                                {jumlah > 0 && (
                                    <span
                                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none tabular-nums ${
                                            isActive ? 'bg-white text-blue-700' : 'bg-amber-100 text-amber-800'
                                        }`}
                                    >
                                        {jumlah > 99 ? '99+' : jumlah}
                                    </span>
                                )}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* Desktop (lg+): sidebar kartu mengambang terpisah (identitas + navigasi) seperti referensi website-desa */}
            <aside
                style={{ width: ringkas ? LEBAR_SIDEBAR_RINGKAS : LEBAR_SIDEBAR }}
                className="hidden shrink-0 space-y-4 transition-[width] duration-200 lg:sticky lg:top-20 lg:flex lg:max-h-[calc(100dvh-6rem)] lg:flex-col"
            >
                <KartuPegawai pegawai={pegawai} ringkas={ringkas} className="shrink-0" />

                <nav
                    aria-label="Menu pegawai"
                    className={`min-h-0 overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-sm [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
                        ringkas ? 'space-y-2.5 p-2.5' : 'p-3'
                    }`}
                >
                    <DaftarGrup aktif={aktif} lencana={lencana} ringkas={ringkas} />
                    <FooterSidebar ringkas={ringkas} />
                </nav>
            </aside>

            {/* Mobile: drawer dari tombol hamburger di header */}
            {drawerBuka && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <div className="absolute inset-0 bg-slate-900/45 backdrop-blur-[2px]" onClick={onTutupDrawer} aria-hidden="true" />
                    <aside
                        role="dialog"
                        aria-modal="true"
                        aria-label="Menu navigasi"
                        className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col overflow-hidden border-r border-slate-200 bg-slate-100 shadow-2xl"
                    >
                        <div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-slate-200 bg-white px-4">
                            <span className="flex items-center gap-2.5">
                                <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-600 text-white shadow-sm" aria-hidden="true">
                                    <Landmark className="h-[18px] w-[18px]" strokeWidth={2} />
                                </span>
                                <span className="flex flex-col">
                                    <span className="text-[15px] font-extrabold leading-none tracking-tight text-slate-900">
                                        Praja<span className="text-blue-600">Hub</span>
                                    </span>
                                    <span className="mt-1 text-[11px] font-medium leading-none text-slate-500">
                                        Pegawai Desa
                                    </span>
                                </span>
                            </span>
                            <button
                                type="button"
                                onClick={onTutupDrawer}
                                aria-label="Tutup menu"
                                className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/35"
                            >
                                <X className="h-4 w-4" aria-hidden="true" />
                            </button>
                        </div>

                        <div className="flex-1 space-y-3 overflow-y-auto p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                            <KartuPegawai pegawai={pegawai} ringkas={false} onPilih={onTutupDrawer} />
                            <nav aria-label="Menu drawer pegawai" className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                                <DaftarGrup aktif={aktif} lencana={lencana} ringkas={false} onPilih={onTutupDrawer} />
                                <FooterSidebar ringkas={false} onPilih={onTutupDrawer} />
                            </nav>
                        </div>
                    </aside>
                </div>
            )}
        </>
    );
}
