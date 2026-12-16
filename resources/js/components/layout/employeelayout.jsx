import { useCallback, useState } from 'react';
import { usePage } from '@inertiajs/react';
import EmployeeSidebar from './employeesidebar';
import EmployeeHeader from './employeeheader';

const KUNCI_RINGKAS = 'sidebar-pegawai-ringkas';

// Kerangka semua halaman pegawai: header penuh di atas (isi terpusat sejajar kontainer),
// sidebar kartu mengambang di kiri (2 kartu terpisah seperti referensi website-desa, bisa diciutkan / bar pill & drawer di HP), isi di kanan.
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
        <div className="relative isolate min-h-dvh bg-slate-100/80 text-slate-800">
            {latar}
            <a href="#isi-utama" className="sr-only z-[60] rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
                Lewati ke isi utama
            </a>

            <EmployeeHeader aktif={aktif} judul={judul} ringkas={ringkas} onToggle={toggle} onBukaMenu={() => setDrawerBuka(true)} pegawai={pegawai} notifikasi={notifikasi} notifikasiContoh={false} />

            <div className="mx-auto w-full max-w-[1440px] px-3.5 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
                <div className="space-y-4 lg:flex lg:items-start lg:gap-6 lg:space-y-0">
                    <EmployeeSidebar aktif={aktif} lencana={lencana} pegawai={pegawai} ringkas={ringkas} drawerBuka={drawerBuka} onTutupDrawer={tutupDrawer} />
                    <main id="isi-utama" className="min-w-0 flex-1 space-y-5 sm:space-y-6">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}
