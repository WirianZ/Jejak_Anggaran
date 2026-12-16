import { Head, usePage } from '@inertiajs/react';
import EmployeeLayout from '../../components/layout/employeelayout';
import PengaduanSection from '../../features/dashboard-pegawai/pengaduan/pengaduansection';
import { PENGADUAN_CONTOH } from '../../features/dashboard-pegawai/data/mockpengaduan';
import { normalisasiPengaduan } from '../../features/dashboard-pegawai/shared/pengaduanadapter';

// Pengaduan & Anti Pungli. Data pegawai dan notifikasi sudah dibagikan server ke semua halaman pegawai
// (HandleInertiaRequests), dan EmployeeLayout membacanya sendiri.
// props.pengaduan: array atau paginator; bentuknya lihat data/mockpengaduan.js. Bila kosong/tidak ada, data contoh dipakai.
export default function PengaduanPegawai() {
    const { props } = usePage();
    const dariServer = normalisasiPengaduan(props.pengaduan);
    const namaPegawai = props.pegawai?.nama ?? 'Pegawai';

    return (
        <>
            <Head title="Pengaduan & Anti Pungli - PrajaHub" />
            <EmployeeLayout aktif="pengaduan" judul="Pengaduan & Anti Pungli">
                <header className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                        <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                            Pengaduan & Anti-Pungli
                        </h1>
                        <span className="inline-flex items-center rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700">
                            Pengawasan Warga
                        </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 sm:text-[13px]">
                        Kelola, selidiki, tindak lanjuti, dan pantau seluruh laporan pengaduan masyarakat secara transparan.
                    </p>
                </header>

                <PengaduanSection awal={dariServer ?? PENGADUAN_CONTOH} namaPegawai={namaPegawai} contoh={!dariServer} />
            </EmployeeLayout>
        </>
    );
}
