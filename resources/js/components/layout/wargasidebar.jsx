import { useEffect, useRef } from 'react';
import { Link, router } from '@inertiajs/react';
import { LogOut, X } from 'lucide-react';
import { LogoMark } from './brand';
import { JAM_LAYANAN, MENU_WARGA } from '../../features/dashboard-warga/menu';

function ItemMenu({ m, aktif, onPilih }) {
    const Ikon = m.ikon;
    const dasar = 'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors';
    const isi = (
        <>
            {aktif && <span className="absolute -left-3 top-2 bottom-2 w-1 rounded-r-full bg-cta" aria-hidden="true" />}
            <Ikon className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="truncate">{m.label}</span>
            {!m.siap && <span className="ml-auto rounded-full bg-surface px-2 py-0.5 text-[10px] font-semibold text-muted ring-1 ring-line">Segera</span>}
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
                aria-current={aktif ? 'page' : undefined}
                className={`${dasar} focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${aktif ? 'bg-soft text-navy' : 'text-body hover:bg-surface hover:text-navy'}`}
            >
                {isi}
            </Link>
        </li>
    );
}

// Sidebar (drawer) warga: dibuka dari tombol tiga garis di navbar dashboard.
//   buka: boolean | onTutup: fungsi menutup | halaman: id menu yang sedang dibuka (lihat features/dashboard-warga/menu.jsx)
// Esc atau klik latar menutupnya, dan halaman di belakang tidak ikut bergulir.
export default function WargaSidebar({ buka, onTutup, halaman }) {
    const tombolTutup = useRef(null);

    useEffect(() => {
        if (!buka) return;
        const onKey = (e) => e.key === 'Escape' && onTutup();
        document.addEventListener('keydown', onKey);
        const awal = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        tombolTutup.current?.focus();
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = awal;
        };
    }, [buka, onTutup]);

    if (!buka) return null;

    return (
        <div className="fixed inset-0 z-[60]">
            <div className="absolute inset-0 bg-navy/50" onClick={onTutup} aria-hidden="true" />
            <aside id="menu-warga" role="dialog" aria-modal="true" aria-label="Menu navigasi" className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-white shadow-xl">
                <div className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-line px-4">
                    <Link href="/dashboard" onClick={onTutup} className="flex min-w-0 items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary" aria-label="Praja Hub, dashboard warga">
                        <LogoMark />
                        <span className="flex min-w-0 flex-col">
                            <span className="truncate text-base font-extrabold leading-none tracking-[-0.02em] text-navy">Praja Hub</span>
                            <span className="mt-1 text-[11px] font-medium leading-none text-body">Portal Warga</span>
                        </span>
                    </Link>
                    <button ref={tombolTutup} type="button" onClick={onTutup} aria-label="Tutup menu" className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-body transition-colors hover:bg-surface hover:text-navy focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary">
                        <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                </div>

                <nav aria-label="Menu warga" className="flex-1 overflow-y-auto px-3 py-4">
                    <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-[0.08em] text-muted">Menu utama</p>
                    <ul className="space-y-1">
                        {MENU_WARGA.map((m) => (
                            <ItemMenu key={m.id} m={m} aktif={m.id === halaman} onPilih={onTutup} />
                        ))}
                    </ul>
                </nav>

                <div className="shrink-0 space-y-2 border-t border-line p-3">
                    <div className="flex items-center gap-3 rounded-xl bg-surface p-3">
                        <span className="h-2 w-2 shrink-0 rounded-full bg-[#16A34A]" aria-hidden="true" />
                        <p className="min-w-0 leading-tight">
                            <span className="block text-[13px] font-bold text-navy">Layanan aktif</span>
                            <span className="mt-0.5 block text-xs font-medium text-body">{JAM_LAYANAN}</span>
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => router.post('/logout')}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary"
                    >
                        <LogOut className="h-5 w-5 shrink-0" aria-hidden="true" />
                        Keluar
                    </button>
                </div>
            </aside>
        </div>
    );
}
