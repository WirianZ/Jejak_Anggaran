import { useCallback, useState } from 'react';
import { usePage } from '@inertiajs/react';
import EmployeeSidebar from './employeesidebar';
import EmployeeHeader from './employeeheader';

// Kerangka semua halaman pegawai: sidebar (bisa diciutkan / drawer di HP) + header + isi.
// Data pegawai dan notifikasi datang dari props bersama (HandleInertiaRequests), jadi halaman
// cukup memberi `aktif` dan `judul`.
//   aktif: id menu yang sedang dibuka (lihat features/dashboard-pegawai/menu.jsx)
export default function EmployeeLayout({ aktif, judul, children }) {
    const { props } = usePage();
    const pegawai = props.pegawai ?? { nama: 'Pegawai', role: 'Pegawai', foto: null };
    const notifikasi = props.notifikasi ?? [];

    const [ringkas, setRingkas] = useState(false);
    const [drawerBuka, setDrawerBuka] = useState(false);
    const tutupDrawer = useCallback(() => setDrawerBuka(false), []);

    return (
        <div className="flex min-h-dvh bg-[#F8FAFC]">
            <a href="#isi-utama" className="sr-only z-[60] rounded-lg bg-white px-4 py-2 text-sm font-semibold text-navy focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
                Lewati ke isi utama
            </a>

            <EmployeeSidebar aktif={aktif} pegawai={pegawai} ringkas={ringkas} onToggle={() => setRingkas((v) => !v)} drawerBuka={drawerBuka} onTutupDrawer={tutupDrawer} />

            <div className="flex min-w-0 flex-1 flex-col">
                <EmployeeHeader judul={judul} pegawai={pegawai} notifikasi={notifikasi} notifikasiContoh={false} onBukaMenu={() => setDrawerBuka(true)} />
                <main id="isi-utama" className="mx-auto w-full max-w-[1200px] flex-1 space-y-6 px-4 py-6 sm:px-8 sm:py-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
