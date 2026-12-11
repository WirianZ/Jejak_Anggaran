import { Link } from '@inertiajs/react';
import { ChevronRight, Home, Menu, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { LogoMark } from './brand';
import MenuSearch from './menusearch';
import NotificationDropdown from './notificationdropdown';
import ProfileDropdown from './profiledropdown';
import { MENU_PEGAWAI } from '../../features/dashboard-pegawai/menu';
import { LEBAR_SIDEBAR, LEBAR_SIDEBAR_RINGKAS } from './employeesidebar';

const tombolIkon =
    'grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-surface text-body transition-colors hover:bg-soft hover:text-navy focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary';

// Header halaman pegawai, selebar layar: logo, tombol ciut sidebar, breadcrumb, pencarian menu, notifikasi, profil.
// Tinggi dikunci 72px; sidebar (employeesidebar.jsx) menempel tepat di bawahnya dengan `top-[72px]`.
// Kelompok logo selebar sidebar supaya tombol ciut selalu sejajar dengan tepi sidebar. Ubah keduanya bersamaan.
export default function EmployeeHeader({ aktif, judul, ringkas, onToggle, onBukaMenu, pegawai, notifikasi, notifikasiContoh }) {
    const menu = MENU_PEGAWAI.find((m) => m.id === aktif);
    const lebarLogo = `calc(${ringkas ? LEBAR_SIDEBAR_RINGKAS : LEBAR_SIDEBAR} - 1.25rem)`;

    return (
        <header className="sticky top-0 z-30 h-[72px] border-b border-line bg-white">
            <div className="flex h-full items-center gap-3 px-4 lg:px-5">
                {/* Mobile: buka drawer */}
                <button type="button" onClick={onBukaMenu} aria-label="Buka menu navigasi" className={`${tombolIkon} lg:hidden`}>
                    <Menu className="h-5 w-5" aria-hidden="true" />
                </button>

                {/* Logo: di desktop selebar sidebar */}
                <div style={{ '--lebar': lebarLogo }} className="flex min-w-0 shrink-0 items-center lg:w-(--lebar) lg:transition-[width] lg:duration-200">
                    <Link href="/dashboard/pegawai" className="flex min-w-0 items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary" aria-label="Praja Hub, dashboard pegawai">
                        <LogoMark className="h-10 w-10 rounded-xl" iconClassName="h-5 w-5" />
                        {!ringkas && (
                            <span className="hidden min-w-0 flex-col sm:flex">
                                <span className="truncate text-base font-extrabold leading-none tracking-[-0.02em] text-cta">Praja Hub</span>
                                <span className="mt-1 text-[11px] font-medium leading-none text-body">Dashboard Pegawai</span>
                            </span>
                        )}
                    </Link>
                </div>

                {/* Desktop: ciutkan / lebarkan sidebar */}
                <button
                    type="button"
                    onClick={onToggle}
                    aria-label={ringkas ? 'Lebarkan sidebar' : 'Ciutkan sidebar'}
                    title={ringkas ? 'Lebarkan sidebar' : 'Ciutkan sidebar'}
                    className={`${tombolIkon} hidden lg:grid`}
                >
                    {ringkas ? <PanelLeftOpen className="h-5 w-5" aria-hidden="true" /> : <PanelLeftClose className="h-5 w-5" aria-hidden="true" />}
                </button>

                {/* Breadcrumb */}
                <nav aria-label="Breadcrumb" className="hidden min-w-0 md:block">
                    <ol className="flex items-center gap-2 text-[13px] text-body">
                        <li>
                            <Link href="/dashboard/pegawai" aria-label="Beranda dashboard pegawai" className="grid place-items-center rounded-md hover:text-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                                <Home className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        </li>
                        {menu && (
                            <>
                                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" aria-hidden="true" />
                                <li className="hidden lg:block">{menu.grup}</li>
                                <ChevronRight className="hidden h-3.5 w-3.5 shrink-0 text-[#94A3B8] lg:block" aria-hidden="true" />
                            </>
                        )}
                        {!menu && <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" aria-hidden="true" />}
                        <li aria-current="page" className="truncate font-semibold text-navy">{menu?.label ?? judul}</li>
                    </ol>
                </nav>

                <div className="ml-auto flex min-w-0 shrink-0 items-center gap-2">
                    <MenuSearch />
                    <NotificationDropdown notifikasi={notifikasi} contoh={notifikasiContoh} />
                    <div className="ml-1 border-l border-line pl-3">
                        <ProfileDropdown nama={pegawai.nama} role={pegawai.role} foto={pegawai.foto} />
                    </div>
                </div>
            </div>
        </header>
    );
}