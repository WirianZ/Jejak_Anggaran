import { Link } from '@inertiajs/react';
import { Landmark } from 'lucide-react';

export const SLOGAN = 'Desa terbuka, warga terlayani';

// Tanda logo: ikon gedung pemerintahan (Landmark dari lucide-react) di atas kotak biru.
// Ukuran bisa diubah lewat props supaya bisa dipakai juga di halaman login dan daftar.
export function LogoMark({ className = 'h-8 w-8 rounded-[10px]', iconClassName = 'h-[18px] w-[18px]' }) {
    return (
        <span className={`grid shrink-0 place-items-center bg-cta text-white ${className}`} aria-hidden="true">
            <Landmark className={iconClassName} strokeWidth={2} />
        </span>
    );
}

// Logo + nama + slogan. Dipakai bersama oleh navbar landing dan navbar dashboard.
export default function Brand({ href = '/' }) {
    return (
        <Link
            href={href}
            aria-label="Praja Hub, ke beranda"
            className="flex shrink-0 items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary"
        >
            <LogoMark />
            <span className="flex flex-col">
                <span className="text-base font-extrabold leading-none tracking-[-0.02em] text-navy">Praja Hub</span>
                <span className="mt-1 hidden whitespace-nowrap text-[11px] font-medium leading-none text-body min-[400px]:block">
                    {SLOGAN}
                </span>
            </span>
        </Link>
    );
}
