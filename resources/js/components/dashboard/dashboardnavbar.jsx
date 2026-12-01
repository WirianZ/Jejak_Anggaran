import { useEffect, useRef, useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';

// Jam layanan desa. Ganti dengan jam sebenarnya.
const JAM_LAYANAN = 'XX:XX - XX:XX WIB';

// Hanya untuk tampilan: dipakai bila server belum mengirim data pengguna (props.auth.user).
const CONTOH_PENGGUNA = { nama: 'Ahmad Fauzi', id_role: 1 };

const ROLE = { 1: 'Warga', 2: 'Pegawai', 3: 'Kepala Desa' };

const NAV_LINKS = [
    { label: 'Dashboard', href: '/dashboard', aktif: true },
    { label: 'Layanan Surat', href: '/#layanan-surat' },
    { label: 'Lacak Berkas', href: '/#lacak-berkas' },
    { label: 'Transparansi APBDes', href: '/#transparansi' },
    { label: 'Radar Proyek', href: '/#radar-proyek' },
];

const linkClass = (aktif) =>
    `rounded-lg px-2.5 py-1.5 text-[13px] font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${
        aktif ? 'bg-soft text-navy' : 'text-body hover:bg-soft hover:text-navy'
    }`;

const itemClass =
    'flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-navy transition-colors hover:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary';

const Icon = ({ children }) => (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {children}
    </svg>
);

function JamLayanan({ className = '' }) {
    return (
        <span className={`items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-muted ${className}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" aria-hidden="true" />
            Layanan aktif: {JAM_LAYANAN}
        </span>
    );
}

export default function DashboardNavbar() {
    const { props } = usePage();
    const user = props.auth?.user ?? CONTOH_PENGGUNA;
    const nama = user.nama ?? user.name ?? CONTOH_PENGGUNA.nama;
    const role = ROLE[user.id_role] ?? 'Warga';
    const inisial = nama.trim().charAt(0).toUpperCase();

    const [menuOpen, setMenuOpen] = useState(false); // menu navigasi (mobile)
    const [profilOpen, setProfilOpen] = useState(false); // buka-ke-bawah profil
    const profilRef = useRef(null);
    const profilBtnRef = useRef(null);

    // Tutup menu profil saat klik di luar atau tekan Esc.
    useEffect(() => {
        if (!profilOpen) return;
        const onPointer = (e) => {
            if (profilRef.current && !profilRef.current.contains(e.target)) setProfilOpen(false);
        };
        const onKey = (e) => {
            if (e.key === 'Escape') {
                setProfilOpen(false);
                profilBtnRef.current?.focus();
            }
        };
        document.addEventListener('pointerdown', onPointer);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('pointerdown', onPointer);
            document.removeEventListener('keydown', onKey);
        };
    }, [profilOpen]);

    const keluar = () => router.post('/logout');

    return (
        <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur">
            <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-10">
                <div className="flex items-center gap-6">
                    <Link href="/" className="flex items-center gap-2 text-base font-extrabold tracking-[-0.02em] text-navy">
                        <span className="grid h-7 w-7 place-items-center rounded-lg bg-cta text-xs text-white" aria-hidden="true">P</span>
                        Praja Hub
                    </Link>

                    <nav aria-label="Navigasi utama" className="hidden items-center gap-0.5 lg:flex">
                        {NAV_LINKS.map((l) => (
                            <Link key={l.href} href={l.href} aria-current={l.aktif ? 'page' : undefined} className={linkClass(l.aktif)}>
                                {l.label}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="flex items-center gap-2.5">
                    <JamLayanan className="hidden xl:inline-flex" />

                    {/* Profil: dibuka ke bawah */}
                    <div ref={profilRef} className="relative">
                        <button
                            ref={profilBtnRef}
                            type="button"
                            onClick={() => setProfilOpen((v) => !v)}
                            aria-expanded={profilOpen}
                            aria-controls="menu-profil"
                            className="flex h-10 items-center gap-2.5 rounded-full border border-line bg-white py-1 pl-1 pr-3 transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary"
                        >
                            <span className="grid h-8 w-8 place-items-center rounded-full bg-cta text-sm font-bold text-white" aria-hidden="true">{inisial}</span>
                            <span className="hidden max-w-[140px] truncate text-[13px] font-semibold text-navy sm:block">{nama}</span>
                            <svg viewBox="0 0 24 24" className={`h-4 w-4 text-body transition-transform ${profilOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M6 9l6 6 6-6" />
                            </svg>
                            <span className="sr-only">Menu profil</span>
                        </button>

                        {profilOpen && (
                            <div
                                id="menu-profil"
                                className="absolute right-0 top-[calc(100%+8px)] w-60 rounded-2xl border border-line bg-white p-2 shadow-[0_20px_44px_-18px_rgba(24,50,75,0.35)]"
                            >
                                <div className="px-3 pb-2.5 pt-2">
                                    <p className="truncate text-sm font-bold text-navy">{nama}</p>
                                    <p className="mt-0.5 text-xs font-medium text-muted">{role}</p>
                                </div>
                                <div className="border-t border-line pt-1.5">
                                    <Link href="/profile" onClick={() => setProfilOpen(false)} className={itemClass}>
                                        <Icon>
                                            <circle cx="12" cy="8" r="3.5" />
                                            <path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" />
                                        </Icon>
                                        Profil
                                    </Link>
                                    <button type="button" onClick={keluar} className={`${itemClass} text-alert hover:bg-[#FBEFF1]`}>
                                        <Icon>
                                            <path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4" />
                                            <path d="M15 8l4 4-4 4M19 12H9" />
                                        </Icon>
                                        Keluar
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={() => setMenuOpen((v) => !v)}
                        aria-expanded={menuOpen}
                        aria-controls="menu-mobile"
                        aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
                        className="grid h-10 w-10 place-items-center rounded-lg border border-line text-navy lg:hidden"
                    >
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                            {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
                        </svg>
                    </button>
                </div>
            </div>

            {menuOpen && (
                <div id="menu-mobile" className="border-t border-line bg-white px-5 pb-5 pt-3 lg:hidden">
                    <nav aria-label="Navigasi seluler" className="flex flex-col">
                        {NAV_LINKS.map((l) => (
                            <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)} aria-current={l.aktif ? 'page' : undefined} className={`${linkClass(l.aktif)} py-3`}>
                                {l.label}
                            </Link>
                        ))}
                    </nav>
                    <JamLayanan className="mt-3 inline-flex" />
                </div>
            )}
        </header>
    );
}