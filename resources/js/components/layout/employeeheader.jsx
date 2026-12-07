import { Menu } from 'lucide-react';
import NotificationDropdown from './notificationdropdown';
import ProfileDropdown from './profiledropdown';
import { sapaan, tanggalHariIni } from '../../features/dashboard-pegawai/shared/format';

// Header halaman pegawai: judul, sapaan + tanggal, notifikasi, dan profil.
// Tinggi dikunci 72px, sama dengan header sidebar (employeesidebar.jsx), supaya garis bawah keduanya
// sejajar dan logo, judul, serta profil berada di satu garis tengah. Ubah keduanya bersamaan.
export default function EmployeeHeader({ judul, pegawai, notifikasi, notifikasiContoh, onBukaMenu }) {
    return (
        <header className="sticky top-0 z-30 h-[72px] border-b border-line bg-white/90 backdrop-blur">
            <div className="flex h-full items-center justify-between gap-4 px-4 sm:px-8">
                <div className="flex min-w-0 items-center gap-3">
                    <button
                        type="button"
                        onClick={onBukaMenu}
                        aria-label="Buka menu navigasi"
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line text-navy transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary lg:hidden"
                    >
                        <Menu className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <div className="min-w-0">
                        <h1 className="truncate text-lg font-extrabold leading-tight tracking-[-0.02em] text-navy sm:text-xl">{judul}</h1>
                        <p className="truncate text-[13px] text-body">
                            {sapaan()}, <span className="font-semibold text-navy">{pegawai.nama}</span>
                            <span className="hidden sm:inline"> · {tanggalHariIni()}</span>
                        </p>
                    </div>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                    <NotificationDropdown notifikasi={notifikasi} contoh={notifikasiContoh} />
                    <ProfileDropdown nama={pegawai.nama} role={pegawai.role} foto={pegawai.foto} />
                </div>
            </div>
        </header>
    );
}