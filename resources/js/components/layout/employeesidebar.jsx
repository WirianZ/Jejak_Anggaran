import { useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { PanelLeftClose, PanelLeftOpen, X } from 'lucide-react';
import { LogoMark } from './brand';
import { MENU_PEGAWAI } from '../../features/dashboard-pegawai/menu';
import { ambilInisial } from '../../features/dashboard-pegawai/shared/format';

function ItemMenu({ m, aktif, ringkas, onPilih }) {
    const Ikon = m.ikon;
    const dasar = 'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors';
    const isi = (
        <>
            {aktif && <span className="absolute -left-3 top-2 bottom-2 w-1 rounded-r-full bg-cta" aria-hidden="true" />}
            <Ikon className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className={ringkas ? 'sr-only' : 'truncate'}>{m.label}</span>
            {!m.siap && !ringkas && <span className="ml-auto rounded-full bg-surface px-2 py-0.5 text-[10px] font-semibold text-muted ring-1 ring-line">Segera</span>}
        </>
    );

    if (!m.siap) {
        return (
            <li>
                <span aria-disabled="true" title={`${m.label} (segera hadir)`} className={`${dasar} cursor-not-allowed text-[#94A3B8]`}>
                    {isi}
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
                className={`${dasar} focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${aktif ? 'bg-soft text-navy' : 'text-body hover:bg-surface hover:text-navy'}`}
            >
                {isi}
            </Link>
        </li>
    );
}

// Isi sidebar: dipakai di versi desktop (bisa diciutkan) dan drawer mobile.
function IsiSidebar({ aktif, pegawai, ringkas, onToggle, onTutup, onPilih }) {
    return (
        <>
            <div className={`flex h-16 shrink-0 items-center border-b border-line px-4 ${ringkas ? 'justify-center' : 'justify-between gap-2'}`}>
                {!ringkas && (
                    <Link href="/dashboard/pegawai" className="flex min-w-0 items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary" aria-label="Praja Hub, dashboard pegawai">
                        <LogoMark />
                        <span className="flex min-w-0 flex-col">
                            <span className="truncate text-base font-extrabold leading-none tracking-[-0.02em] text-navy">Praja Hub</span>
                            <span className="mt-1 text-[11px] font-medium leading-none text-body">Pegawai Desa</span>
                        </span>
                    </Link>
                )}
                {onToggle && (
                    <button
                        type="button"
                        onClick={onToggle}
                        aria-label={ringkas ? 'Lebarkan sidebar' : 'Ciutkan sidebar'}
                        title={ringkas ? 'Lebarkan sidebar' : 'Ciutkan sidebar'}
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-body transition-colors hover:bg-surface hover:text-navy focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary"
                    >
                        {ringkas ? <PanelLeftOpen className="h-5 w-5" aria-hidden="true" /> : <PanelLeftClose className="h-5 w-5" aria-hidden="true" />}
                    </button>
                )}
                {onTutup && (
                    <button type="button" onClick={onTutup} aria-label="Tutup menu" className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-body hover:bg-surface hover:text-navy focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary">
                        <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                )}
            </div>

            <nav aria-label="Menu pegawai" className="flex-1 overflow-y-auto px-3 py-4">
                {!ringkas && <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-[0.08em] text-muted">Menu utama</p>}
                <ul className="space-y-1">
                    {MENU_PEGAWAI.map((m) => (
                        <ItemMenu key={m.id} m={m} aktif={m.id === aktif} ringkas={ringkas} onPilih={onPilih} />
                    ))}
                </ul>
            </nav>

            <div className={`shrink-0 border-t border-line p-3 ${ringkas ? 'flex justify-center' : ''}`}>
                <div className={`flex items-center gap-3 rounded-xl bg-surface p-2.5 ${ringkas ? 'bg-transparent p-0' : ''}`} title={ringkas ? `${pegawai.nama} · ${pegawai.role}` : undefined}>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cta text-[13px] font-bold text-white" aria-hidden="true">
                        {ambilInisial(pegawai.nama)}
                    </span>
                    {!ringkas && (
                        <span className="min-w-0">
                            <span className="block truncate text-[13px] font-bold leading-tight text-navy">{pegawai.nama}</span>
                            <span className="mt-0.5 block truncate text-[11px] font-medium leading-tight text-body">{pegawai.jabatan ?? pegawai.role}</span>
                        </span>
                    )}
                </div>
            </div>
        </>
    );
}

export default function EmployeeSidebar({ aktif, pegawai, ringkas, onToggle, drawerBuka, onTutupDrawer }) {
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
            {/* Desktop */}
            <aside className={`sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-line bg-white transition-[width] duration-200 lg:flex ${ringkas ? 'w-[76px]' : 'w-72'}`}>
                <IsiSidebar aktif={aktif} pegawai={pegawai} ringkas={ringkas} onToggle={onToggle} />
            </aside>

            {/* Mobile: drawer */}
            {drawerBuka && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <div className="absolute inset-0 bg-navy/50" onClick={onTutupDrawer} aria-hidden="true" />
                    <aside role="dialog" aria-modal="true" aria-label="Menu navigasi" className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-white shadow-xl">
                        <IsiSidebar aktif={aktif} pegawai={pegawai} ringkas={false} onTutup={onTutupDrawer} onPilih={onTutupDrawer} />
                    </aside>
                </div>
            )}
        </>
    );
}