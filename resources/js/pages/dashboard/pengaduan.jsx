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
            <Head title="Pengaduan & Anti Pungli - Praja Hub" />
            <EmployeeLayout aktif="pengaduan" judul="Pengaduan & Anti Pungli">
                <p className="-mt-2 text-sm text-body">Kelola, tindak lanjuti, dan pantau laporan masyarakat.</p>
                <PengaduanSection awal={dariServer ?? PENGADUAN_CONTOH} namaPegawai={namaPegawai} contoh={!dariServer} />
            </EmployeeLayout>
        </>
    );
}