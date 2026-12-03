import { Menu, X } from 'lucide-react';

// Gaya link navbar. `aktif` dipakai untuk menandai halaman yang sedang dibuka.
export const navLinkClass = (aktif = false) =>
    `rounded-lg px-2.5 py-1.5 text-[13px] font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${
        aktif ? 'bg-soft text-navy' : 'text-body hover:bg-soft hover:text-navy'
    }`;

// Kerangka bar: header menempel di atas, tinggi dan lebar isi yang sama untuk semua navbar.
// `children` = isi bar (logo, link, sisi kanan). `mobile` = panel menu untuk layar kecil.
export function NavShell({ children, mobile }) {
    return (
        <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur">
            <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-10">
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
