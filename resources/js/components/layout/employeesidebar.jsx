import { useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { Landmark, X } from 'lucide-react';
import { LogoMark, SLOGAN } from './brand';
import { MENU_PEGAWAI, kelompokkanMenu } from '../../features/dashboard-pegawai/menu';

export const LEBAR_SIDEBAR = '16rem';
export const LEBAR_SIDEBAR_RINGKAS = '4.75rem';

const KELOMPOK = kelompokkanMenu(MENU_PEGAWAI);

// Setiap kelompok menu punya warna sendiri: titik di judul kelompok, kotak ikon, dan cahaya saat menu aktif.
const WARNA_GRUP = {
    Utama: { dot: 'bg-[#38BDF8]', chip: 'bg-[#38BDF8]/20 text-[#BAE6FD]', chipAktif: 'bg-[#38BDF8] text-white', glow: 'shadow-[0_0_16px_rgb(56_189_248/0.6)]' },
    Pelayanan: { dot: 'bg-[#FBBF24]', chip: 'bg-[#FBBF24]/20 text-[#FDE68A]', chipAktif: 'bg-[#FBBF24] text-[#78350F]', glow: 'shadow-[0_0_16px_rgb(251_191_36/0.6)]' },
    Pengawasan: { dot: 'bg-[#FB7185]', chip: 'bg-[#FB7185]/20 text-[#FECDD3]', chipAktif: 'bg-[#FB7185] text-white', glow: 'shadow-[0_0_16px_rgb(251_113_133/0.6)]' },
    Keuangan: { dot: 'bg-[#34D399]', chip: 'bg-[#34D399]/20 text-[#A7F3D0]', chipAktif: 'bg-[#34D399] text-[#064E3B]', glow: 'shadow-[0_0_16px_rgb(52_211_153/0.6)]' },
    Manajemen: { dot: 'bg-[#A78BFA]', chip: 'bg-[#A78BFA]/20 text-[#DDD6FE]', chipAktif: 'bg-[#A78BFA] text-white', glow: 'shadow-[0_0_16px_rgb(167_139_250/0.6)]' },
    Konfigurasi: { dot: 'bg-[#2DD4BF]', chip: 'bg-[#2DD4BF]/20 text-[#99F6E4]', chipAktif: 'bg-[#2DD4BF] text-[#134E4A]', glow: 'shadow-[0_0_16px_rgb(45_212_191/0.6)]' },
    Bantuan: { dot: 'bg-[#F472B6]', chip: 'bg-[#F472B6]/20 text-[#FBCFE8]', chipAktif: 'bg-[#F472B6] text-white', glow: 'shadow-[0_0_16px_rgb(244_114_182/0.6)]' },
};
const WARNA_BAWAAN = { dot: 'bg-white', chip: 'bg-white/15 text-white', chipAktif: 'bg-white text-cta', glow: 'shadow-[0_0_16px_rgb(255_255_255/0.5)]' };

// Lencana angka (mis. jumlah surat menunggu). Di mode ringkas menempel di pojok ikon.
function Lencana({ jumlah, ringkas }) {
    if (!jumlah) return null;
    const teks = jumlah > 99 ? '99+' : jumlah;
    return (
        <span
            className={
                ringkas
                    ? 'absolute -right-1.5 -top-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#FBBF24] px-1 text-[10px] font-extrabold leading-none text-[#78350F] ring-2 ring-[#123A7A]'
                    : 'ml-auto grid h-[22px] min-w-[22px] place-items-center rounded-full bg-[#FBBF24] px-1.5 text-[11px] font-extrabold leading-none text-[#78350F] shadow-sm'
            }
            aria-label={`${jumlah} menunggu`}
        >
            {teks}
        </span>
    );
}

function ItemMenu({ m, w, aktif, ringkas, lencana, onPilih }) {
    const Ikon = m.ikon;
    const dasar = `group relative flex items-center rounded-2xl text-sm font-semibold transition-all duration-200 ${ringkas ? 'mx-auto h-12 w-12 justify-center' : 'gap-3 px-2.5 py-2'}`;
    const kotak = `relative grid shrink-0 place-items-center rounded-xl transition-all duration-200 ${ringkas ? 'h-10 w-10' : 'h-9 w-9'}`;

    const isi = (
        <>
            {aktif && <span className={`absolute top-1/2 h-6 w-1.5 -translate-y-1/2 rounded-r-full ${w.dot} ${w.glow} ${ringkas ? '-left-3' : '-left-4'}`} aria-hidden="true" />}
            <span className={`${kotak} ${!m.siap ? 'border border-dashed border-white/25 bg-white/5 text-white/45' : aktif ? `${w.chipAktif} ${w.glow}` : `${w.chip} group-hover:scale-110`}`}>
                <Ikon className="h-[18px] w-[18px]" aria-hidden="true" />
                {ringkas && <Lencana jumlah={lencana} ringkas />}
            </span>
            {!ringkas && <span className="truncate">{m.label}</span>}
            {!ringkas && !m.siap && <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white/70 ring-1 ring-white/15">Segera</span>}
            {!ringkas && m.siap && <Lencana jumlah={lencana} ringkas={false} />}
        </>
    );

    if (!m.siap) {
        return (
            <li>
                <span aria-disabled="true" title={`${m.label} (segera hadir)`} className={`${dasar} cursor-not-allowed text-white/45`}>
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
                className={`${dasar} focus:outline-none focus-visible:ring-[3px] focus-visible:ring-white/70 ${
                    aktif ? 'bg-white/[0.14] text-white shadow-sm ring-1 ring-white/20' : `text-white/85 hover:bg-white/[0.08] hover:text-white ${ringkas ? '' : 'motion-safe:hover:translate-x-0.5'}`
                }`}
            >
                {isi}
                {ringkas && <span className="sr-only">{m.label}</span>}
            </Link>
        </li>
    );
}

// Hiasan latar sidebar: dua cahaya (biru muda di atas, ungu di bawah), lingkaran sepusat, dan bintik halus.
function Dekor() {
    return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <span className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#38BDF8]/25 blur-3xl" />
            <span className="absolute -bottom-20 -right-16 h-60 w-60 rounded-full bg-[#8B5CF6]/30 blur-3xl" />
            <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" className="absolute -bottom-24 -left-20 h-72 w-72 text-white opacity-[0.07]">
                {[30, 52, 74, 96].map((r) => <circle key={r} cx="100" cy="100" r={r} strokeWidth="1.2" />)}
            </svg>
            <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1.2px)', backgroundSize: '18px 18px' }} />
        </div>
    );
}

// Isi sidebar: dipakai di versi desktop (bisa diciutkan) dan drawer mobile.
function IsiSidebar({ aktif, lencana, ringkas, onTutup, onPilih }) {
    return (
        <>
            {onTutup && (
                <div className="relative flex h-[72px] shrink-0 items-center justify-between gap-2 border-b border-white/15 px-4">
                    <span className="flex items-center gap-2.5">
                        <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-white text-cta" aria-hidden="true">
                            <Landmark className="h-[18px] w-[18px]" strokeWidth={2} />
                        </span>
                        <span className="flex flex-col">
                            <span className="text-base font-extrabold leading-none tracking-[-0.02em] text-white">Praja Hub</span>
                            <span className="mt-1 text-[11px] font-medium leading-none text-white/75">Pegawai Desa</span>
                        </span>
                    </span>
                    <button type="button" onClick={onTutup} aria-label="Tutup menu" className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white/90 hover:bg-white/10 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-white/70">
                        <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                </div>
            )}

            <nav aria-label="Menu pegawai" className={`relative flex-1 overflow-y-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${ringkas ? 'px-3' : 'px-4'}`}>
                {KELOMPOK.map((g, i) => {
                    const w = WARNA_GRUP[g.grup] ?? WARNA_BAWAAN;
                    return (
                        <div key={g.grup} className={i > 0 ? (ringkas ? 'mt-3 pt-1' : 'mt-5') : ''}>
                            {ringkas ? (
                                i > 0 && <span className={`mx-auto mb-3 block h-1 w-6 rounded-full opacity-60 ${w.dot}`} aria-hidden="true" />
                            ) : (
                                <p className="mb-2 flex items-center gap-2 px-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/70">
                                    <span className={`h-1.5 w-1.5 rounded-full ${w.dot}`} aria-hidden="true" />
                                    {g.grup}
                                    <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
                                </p>
                            )}
                            <ul className="space-y-1">
                                {g.menu.map((m) => (
                                    <ItemMenu key={m.id} m={m} w={w} aktif={m.id === aktif} ringkas={ringkas} lencana={lencana?.[m.id]} onPilih={onPilih} />
                                ))}
                            </ul>
                        </div>
                    );
                })}
            </nav>

            {ringkas ? (
                <div className="relative mx-3 shrink-0 py-4" title="Praja Hub">
                    <span className="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-white/85 ring-1 ring-white/15">
                        <Landmark className="h-5 w-5" aria-hidden="true" />
                    </span>
                </div>
            ) : (
                <div className="relative mx-4 mb-4 shrink-0 rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/15 backdrop-blur-sm">
                    <div className="flex items-center gap-3">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-cta" aria-hidden="true">
                            <Landmark className="h-[18px] w-[18px]" />
                        </span>
                        <div className="min-w-0 text-[11px] leading-snug">
                            <p className="font-semibold text-white">{SLOGAN}</p>
                            <p className="mt-0.5 text-white/70">Praja Hub © {new Date().getFullYear()}</p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

const GRADASI = 'relative bg-linear-to-b from-[#0B2447] via-[#123A7A] to-[#1D4ED8] text-white';

export default function EmployeeSidebar({ aktif, lencana, ringkas, drawerBuka, onTutupDrawer }) {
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

    return (
        <>
            {/* Desktop: menempel di bawah header (tinggi header 72px, lihat employeeheader.jsx) */}
            <aside
                style={{ width: ringkas ? LEBAR_SIDEBAR_RINGKAS : LEBAR_SIDEBAR }}
                className={`sticky top-[72px] hidden h-[calc(100dvh-72px)] shrink-0 flex-col overflow-hidden rounded-tr-[28px] shadow-[inset_-1px_0_0_rgb(255_255_255/0.1)] transition-[width] duration-200 lg:flex ${GRADASI}`}
            >
                <Dekor />
                <IsiSidebar aktif={aktif} lencana={lencana} ringkas={ringkas} />
            </aside>

            {/* Mobile: drawer */}
            {drawerBuka && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <div className="absolute inset-0 bg-navy/50" onClick={onTutupDrawer} aria-hidden="true" />
                    <aside role="dialog" aria-modal="true" aria-label="Menu navigasi" className={`absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col overflow-hidden shadow-xl ${GRADASI}`}>
                        <Dekor />
                        <IsiSidebar aktif={aktif} lencana={lencana} ringkas={false} onTutup={onTutupDrawer} onPilih={onTutupDrawer} />
                    </aside>
                </div>
            )}
        </>
    );
}
