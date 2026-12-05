import { useRef, useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { ChevronDown, LogOut, User } from 'lucide-react';
import useDismiss from '../ui/usedismiss';
import { ambilInisial } from '../../features/dashboard-pegawai/shared/format';

const item =
    'flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-navy transition-colors hover:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary';

// Tombol profil di header: inisial + nama, membuka menu ke bawah (Profil, Keluar).
export default function ProfileDropdown({ nama, role }) {
    const [buka, setBuka] = useState(false);
    const ref = useRef(null);
    const tombol = useRef(null);
    useDismiss(buka, ref, () => setBuka(false), tombol);

    return (
        <div ref={ref} className="relative">
            <button
                ref={tombol}
                type="button"
                onClick={() => setBuka((v) => !v)}
                aria-expanded={buka}
                aria-controls="menu-profil-pegawai"
                className="flex items-center gap-2.5 rounded-xl border border-line bg-white p-1.5 text-left transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary sm:pr-3"
            >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cta text-[13px] font-bold text-white" aria-hidden="true">
                    {ambilInisial(nama)}
                </span>
                <span className="hidden min-w-0 sm:block">
                    <span className="block max-w-[150px] truncate text-[13px] font-bold leading-tight text-navy">{nama}</span>
                    <span className="mt-0.5 block text-[11px] font-medium leading-tight text-body">{role}</span>
                </span>
                <ChevronDown className={`hidden h-4 w-4 text-body transition-transform sm:block ${buka ? 'rotate-180' : ''}`} aria-hidden="true" />
                <span className="sr-only">Menu profil {nama}</span>
            </button>

            {buka && (
                <div id="menu-profil-pegawai" className="absolute right-0 top-[calc(100%+8px)] z-40 w-56 rounded-2xl border border-line bg-white p-2 shadow-[0_20px_44px_-18px_rgba(24,50,75,0.35)]">
                    <div className="px-3 pb-2.5 pt-2 sm:hidden">
                        <p className="truncate text-sm font-bold text-navy">{nama}</p>
                        <p className="mt-0.5 text-xs font-medium text-body">{role}</p>
                    </div>
                    <div className="border-t border-line pt-1.5 sm:border-t-0 sm:pt-0">
                        <Link href="/profile" onClick={() => setBuka(false)} className={item}>
                            <User className="h-[18px] w-[18px]" aria-hidden="true" />
                            Profil
                        </Link>
                        <button type="button" onClick={() => router.post('/logout')} className={`${item} text-red-600 hover:bg-red-50`}>
                            <LogOut className="h-[18px] w-[18px]" aria-hidden="true" />
                            Keluar
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}