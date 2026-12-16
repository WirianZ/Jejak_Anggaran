import { useState } from 'react';
import { Link } from '@inertiajs/react';
import Brand from './brand';
import { NavShell, NavMenuButton, MobilePanel, navLinkClass } from './navshell';

const NAV_LINKS = [
    { label: 'Layanan Surat', href: '#layanan-surat' },
    { label: 'Lacak Berkas', href: '#lacak-berkas' },
    { label: 'Transparansi APBDes', href: '#transparansi-anggaran' },
    { label: 'Radar Proyek', href: '#radar-pembangunan' },
    { label: 'FAQ', href: '#faq' },
];

// Navbar landing page (untuk tamu): link mengarah ke section di halaman yang sama.
export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <NavShell
            mobile={
                open && (
                    <MobilePanel>
                        <nav aria-label="Navigasi seluler" className="flex flex-col">
                            {NAV_LINKS.map((l) => (
                                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className={`${navLinkClass()} py-3`}>
                                    {l.label}
                                </a>
                            ))}
                        </nav>
                        <div className="mt-3 grid grid-cols-2 gap-2.5">
                            <Link href="/login" className="inline-flex h-11 items-center justify-center rounded-xl border border-line text-sm font-semibold text-navy">
                                Masuk
                            </Link>
                            <Link href="/register" className="inline-flex h-11 items-center justify-center rounded-xl bg-cta text-sm font-semibold text-white">
                                Daftar Akun Warga
                            </Link>
                        </div>
                    </MobilePanel>
                )
            }
        >
            <Brand />

            <nav aria-label="Navigasi utama" className="hidden items-center gap-0.5 lg:flex">
                {NAV_LINKS.map((l) => (
                    <a key={l.href} href={l.href} className={navLinkClass()}>{l.label}</a>
                ))}
            </nav>

            <div className="hidden items-center gap-2.5 lg:flex">
                <Link
                    href="/login"
                    className="inline-flex h-10 items-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/40"
                >
                    Masuk
                </Link>
                <Link
                    href="/register"
                    className="inline-flex h-10 items-center rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/40 focus-visible:ring-offset-2"
                >
                    Daftar Akun Warga
                </Link>
            </div>

            <NavMenuButton open={open} onClick={() => setOpen((v) => !v)} />
        </NavShell>
    );
}
