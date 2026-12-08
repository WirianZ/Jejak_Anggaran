import { useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { Landmark, X } from 'lucide-react';
import { LogoMark, SLOGAN } from './brand';
import { MENU_PEGAWAI, kelompokkanMenu } from '../../features/dashboard-pegawai/menu';

export const LEBAR_SIDEBAR = '16rem';
export const LEBAR_SIDEBAR_RINGKAS = '4.75rem';

const KELOMPOK = kelompokkanMenu(MENU_PEGAWAI);

// Lencana angka (mis. jumlah surat menunggu). Di mode ringkas menempel di pojok ikon.
function Lencana({ jumlah, ringkas }) {
    if (!jumlah) return null;
    const teks = jumlah > 99 ? '99+' : jumlah;
    return (
        <span
            className={
                ringkas
                    ? 'absolute -right-1.5 -top-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-white px-1 text-[10px] font-bold leading-none text-cta shadow-sm'
                    : 'ml-auto grid h-[22px] min-w-[22px] place-items-center rounded-md bg-white px-1.5 text-[11px] font-bold leading-none text-cta'
            }
            aria-label={`${jumlah} menunggu`}
        >
            {teks}
        </span>
    );
}

function ItemMenu({ m, aktif, ringkas, lencana, onPilih }) {
    const Ikon = m.ikon;
    const dasar = `group relative flex items-center rounded-xl text-sm font-semibold transition-colors ${ringkas ? 'mx-auto h-11 w-11 justify-center' : 'gap-3 px-3 py-2.5'}`;
    const isi = (
        <>
            {aktif && <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-white" aria-hidden="true" />}
            <span className="relative grid shrink-0 place-items-center">
                <Ikon className="h-5 w-5" aria-hidden="true" />
                {ringkas && <Lencana jumlah={lencana} ringkas />}
            </span>
            {!ringkas && <span className="truncate">{m.label}</span>}
            {!ringkas && !m.siap && <span className="ml-auto rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-white/80">Segera</span>}
            {!ringkas && m.siap && <Lencana jumlah={lencana} ringkas={false} />}
        </>
    );

    if (!m.siap) {
        return (
            <li>
                <span aria-disabled="true" title={`${m.label} (segera hadir)`} className={`${dasar} cursor-not-allowed text-white/50`}>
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
                className={`${dasar} focus:outline-none focus-visible:ring-[3px] focus-visible:ring-white/70 ${aktif ? 'bg-white/20 text-white' : 'text-white/90 hover:bg-white/10 hover:text-white'}`}
            >
                {isi}
                {ringkas && <span className="sr-only">{m.label}</span>}
            </Link>
        </li>
    );
}

// Isi sidebar: dipakai di versi desktop (bisa diciutkan) dan drawer mobile.
function IsiSidebar({ aktif, lencana, ringkas, onTutup, onPilih }) {
    return (
        <>
            {onTutup && (
                <div className="flex h-[72px] shrink-0 items-center justify-between gap-2 border-b border-white/15 px-4">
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

            <nav aria-label="Menu pegawai" className={`flex-1 overflow-y-auto py-4 ${ringkas ? 'px-3' : 'px-4'}`}>
                {KELOMPOK.map((g, i) => (
                    <div key={g.grup} className={i > 0 ? (ringkas ? 'mt-3 border-t border-white/20 pt-3' : 'mt-5') : ''}>
                        {!ringkas && <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.1em] text-white/70">{g.grup}</p>}
                        <ul className="space-y-1">
                            {g.menu.map((m) => (
                                <ItemMenu key={m.id} m={m} aktif={m.id === aktif} ringkas={ringkas} lencana={lencana?.[m.id]} onPilih={onPilih} />
                            ))}
                        </ul>
                    </div>
                ))}
            </nav>

            {ringkas ? (
                <div className="mx-3 shrink-0 border-t border-white/20 py-4 text-white/80" title="Praja Hub">
                    <Landmark className="mx-auto h-5 w-5" aria-hidden="true" />
                </div>
            ) : (
                <div className="mx-4 shrink-0 border-t border-white/15 py-4 text-[11px] leading-relaxed text-white/80">
                    <p className="font-medium text-white">{SLOGAN}</p>
                    <p>Praja Hub © {new Date().getFullYear()}</p>
                </div>
            )}
        </>
    );
}

const GRADASI = 'bg-linear-to-b from-cta to-[#1E4FD6] text-white';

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
                className={`sticky top-[72px] hidden h-[calc(100dvh-72px)] shrink-0 flex-col overflow-hidden rounded-tr-[28px] transition-[width] duration-200 lg:flex ${GRADASI}`}
            >
                <IsiSidebar aktif={aktif} lencana={lencana} ringkas={ringkas} />
            </aside>

            {/* Mobile: drawer */}
            {drawerBuka && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <div className="absolute inset-0 bg-navy/50" onClick={onTutupDrawer} aria-hidden="true" />
                    <aside role="dialog" aria-modal="true" aria-label="Menu navigasi" className={`absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col shadow-xl ${GRADASI}`}>
                        <IsiSidebar aktif={aktif} lencana={lencana} ringkas={false} onTutup={onTutupDrawer} onPilih={onTutupDrawer} />
                    </aside>
                </div>
            )}
        </>
    );
}