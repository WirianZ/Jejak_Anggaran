import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import { ChevronDown, LogOut, Menu, User } from 'lucide-react';
import Brand from './brand';
import { NavShell } from './navshell';
import WargaSidebar from './wargasidebar';

// Hanya untuk tampilan: dipakai bila server belum mengirim data pengguna (props.auth.user).
const CONTOH_PENGGUNA = { nama: 'Ahmad Fauzi', id_role: 2 };

// Harus sama dengan konstanta ROLE_* di app/Models/User.php.
const ROLE = { 1: 'Admin', 2: 'Warga', 3: 'Pegawai' };

const itemClass =
    'flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-navy transition-colors hover:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary';

// Inisial dari dua kata pertama nama, contoh "Ahmad Fauzi Rahman" menjadi "AF".
const ambilInisial = (nama) =>
    nama
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((kata) => kata.charAt(0).toUpperCase())
        .join('');

// Foto profil berupa lingkaran berisi inisial nama.
function Avatar({ inisial }) {
    return (
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cta text-[13px] font-bold text-white" aria-hidden="true">
            {inisial}
        </span>
    );
}

// halaman: id menu sidebar yang sedang dibuka ('dashboard' | 'profil'), lihat features/dashboard-warga/menu.jsx.
// Jam layanan sekarang ada di bagian bawah sidebar.
export default function DashboardNavbar({ halaman = 'dashboard' }) {
    const { props } = usePage();
    const user = props.auth?.user ?? CONTOH_PENGGUNA;
    const nama = user.nama ?? user.name ?? CONTOH_PENGGUNA.nama;
    const role = ROLE[user.id_role] ?? 'Warga';
    const inisial = ambilInisial(nama) || '?';

    const [drawerBuka, setDrawerBuka] = useState(false); // sidebar menu (drawer)
    const menuBtnRef = useRef(null);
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

    const tutupDrawer = useCallback(() => {
        setDrawerBuka(false);
        menuBtnRef.current?.focus();
    }, []);

    const keluar = () => router.post('/logout');

    return (
        <>
            <NavShell>
                <div className="flex min-w-0 items-center gap-3">
                    {/* Tombol tiga garis: membuka sidebar di kiri */}
                    <button
                        ref={menuBtnRef}
                        type="button"
                        onClick={() => setDrawerBuka(true)}
                        aria-expanded={drawerBuka}
                        aria-controls="menu-warga"
                        aria-label="Buka menu navigasi"
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line text-navy transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary"
                    >
                        <Menu className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <Brand />
                </div>

                <div className="flex items-center gap-2.5">
                    {/* Kartu profil: inisial + nama, membuka menu ke bawah */}
                    <div ref={profilRef} className="relative">
                        <button
                            ref={profilBtnRef}
                            type="button"
                            onClick={() => setProfilOpen((v) => !v)}
                            aria-expanded={profilOpen}
                            aria-controls="menu-profil"
                            className="flex items-center gap-2.5 rounded-xl border border-line bg-white p-1.5 text-left transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary sm:pr-3"
                        >
                            <Avatar inisial={inisial} />
                            <span className="hidden min-w-0 sm:block">
                                <span className="block max-w-[150px] truncate text-[13px] font-bold leading-tight text-navy">{nama}</span>
                                <span className="mt-0.5 block text-[11px] font-medium leading-tight text-body">{role}</span>
                            </span>
                            <ChevronDown className={`hidden h-4 w-4 text-body transition-transform sm:block ${profilOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                            <span className="sr-only">Menu profil {nama}</span>
                        </button>

                        {profilOpen && (
                            <div
                                id="menu-profil"
                                className="absolute right-0 top-[calc(100%+8px)] w-60 rounded-2xl border border-line bg-white p-2 shadow-[0_20px_44px_-18px_rgba(24,50,75,0.35)]"
                            >
                                {/* Nama hanya diulang di sini pada layar kecil, karena kartunya hanya menampilkan inisial. */}
                                <div className="px-3 pb-2.5 pt-2 sm:hidden">
                                    <p className="truncate text-sm font-bold text-navy">{nama}</p>
                                    <p className="mt-0.5 text-xs font-medium text-body">{role}</p>
                                </div>
                                <div className="border-t border-line pt-1.5 sm:border-t-0 sm:pt-0">
                                    <Link href="/profile" onClick={() => setProfilOpen(false)} className={itemClass}>
                                        <User className="h-[18px] w-[18px]" aria-hidden="true" />
                                        Profil
                                    </Link>
                                    <button type="button" onClick={keluar} className={`${itemClass} text-red-600 hover:bg-red-50`}>
                                        <LogOut className="h-[18px] w-[18px]" aria-hidden="true" />
                                        Keluar
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </NavShell>

            <WargaSidebar buka={drawerBuka} onTutup={tutupDrawer} halaman={halaman} />
        </>
    );
}
