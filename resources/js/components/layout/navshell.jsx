import { Menu, X } from 'lucide-react';

// Gaya link navbar. `aktif` dipakai untuk menandai halaman yang sedang dibuka.
export const navLinkClass = (aktif = false) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/40 ${
        aktif ? 'bg-blue-50 font-semibold text-blue-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
    }`;

// Kerangka bar: header menempel di atas, tinggi dan lebar isi yang sama untuk semua navbar.
// `children` = isi bar (logo, link, sisi kanan). `mobile` = panel menu untuk layar kecil.
export function NavShell({ children, mobile }) {
    return (
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
            <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
                {children}
            </div>
            {mobile}
        </header>
    );
}

// Tombol hamburger untuk layar kecil.
export function NavMenuButton({ open, onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line text-navy transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary lg:hidden"
        >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
    );
}

// Panel menu untuk layar kecil.
export function MobilePanel({ children }) {
    return (
        <div id="menu-mobile" className="border-t border-line bg-white px-5 pb-5 pt-3 lg:hidden">
            {children}
        </div>
    );
}
