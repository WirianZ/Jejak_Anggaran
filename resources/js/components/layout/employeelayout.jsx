import { useCallback, useState } from 'react';
import { usePage } from '@inertiajs/react';
import EmployeeSidebar from './employeesidebar';
import EmployeeHeader from './employeeheader';

const KUNCI_RINGKAS = 'sidebar-pegawai-ringkas';

// Kerangka semua halaman pegawai: header penuh di atas, sidebar biru (bisa diciutkan / drawer di HP) di kiri, isi di kanan.
// Data pegawai, notifikasi, dan jumlah surat menunggu datang dari props bersama (HandleInertiaRequests),
// jadi halaman cukup memberi `aktif` dan `judul`.
//   aktif: id menu yang sedang dibuka (lihat features/dashboard-pegawai/menu.jsx)
//   latar: (opsional) elemen hiasan di belakang isi halaman, mis. <LatarArsip />. Tanpa ini latar tetap polos.
export default function EmployeeLayout({ aktif, judul, latar = null, children }) {
    const { props } = usePage();
    const pegawai = props.pegawai ?? { nama: 'Pegawai', role: 'Pegawai', foto: null };
    const notifikasi = props.notifikasi ?? [];
    const lencana = { surat: props.jumlahMenunggu ?? 0 };

    // Pilihan ciut/lebar diingat di browser; gagal baca/tulis storage tidak boleh merusak halaman.
    const [ringkas, setRingkas] = useState(() => {
        try {
            return localStorage.getItem(KUNCI_RINGKAS) === '1';
        } catch {
            return false;
        }
    });
    const toggle = useCallback(() => {
        setRingkas((v) => {
            try {
                localStorage.setItem(KUNCI_RINGKAS, v ? '0' : '1');
            } catch {
                /* abaikan */
            }
            return !v;
        });
    }, []);

    const [drawerBuka, setDrawerBuka] = useState(false);
    const tutupDrawer = useCallback(() => setDrawerBuka(false), []);

    return (
        <div className="relative isolate min-h-dvh bg-[#F8FAFC]">
            {latar}
            <a href="#isi-utama" className="sr-only z-[60] rounded-lg bg-white px-4 py-2 text-sm font-semibold text-navy focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
                Lewati ke isi utama
            </a>

            <EmployeeHeader aktif={aktif} judul={judul} ringkas={ringkas} onToggle={toggle} onBukaMenu={() => setDrawerBuka(true)} pegawai={pegawai} notifikasi={notifikasi} notifikasiContoh={false} />

            <div className="flex">
                <EmployeeSidebar aktif={aktif} lencana={lencana} ringkas={ringkas} drawerBuka={drawerBuka} onTutupDrawer={tutupDrawer} />
                <main id="isi-utama" className="mx-auto w-full min-w-0 max-w-[1200px] flex-1 space-y-6 px-4 py-6 sm:px-8 sm:py-8">
                    {children}
                </main>
            </div>
        </div>
    );
}