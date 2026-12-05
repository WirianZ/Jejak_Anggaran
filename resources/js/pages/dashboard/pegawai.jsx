import { useRef, useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import EmployeeLayout from '../../components/layout/employeelayout';
import ProfileCard from '../../features/dashboard-pegawai/dashboard/profilecard';
import QuickActions from '../../features/dashboard-pegawai/dashboard/quickactions';
import StatSection from '../../features/dashboard-pegawai/dashboard/statsection';
import RecentRequests from '../../features/dashboard-pegawai/dashboard/recentrequests';
import { NOTIFIKASI_CONTOH, PENGAJUAN_CONTOH } from '../../features/dashboard-pegawai/data/mockdata';

// Dashboard pegawai. Data asli dikirim server lewat props (lihat data/mockdata.js untuk bentuknya);
// selama belum ada, data contoh dipakai dan diberi label "Data contoh".
export default function DashboardPegawai() {
    const { props } = usePage();

    const user = props.user ?? {};
    const pegawai = {
        nama: user.nama_lengkap ?? props.auth?.user?.nama ?? 'Pegawai',
        role: user.role ?? 'Pegawai',
        email: user.email ?? null,
        jabatan: user.jabatan ?? null,
        status: user.status ?? null,
    };

    const pengajuanContoh = !Array.isArray(props.pengajuan);
    const pengajuan = pengajuanContoh ? PENGAJUAN_CONTOH : props.pengajuan;
    const notifikasiContoh = !Array.isArray(props.notifikasi);
    const notifikasi = notifikasiContoh ? NOTIFIKASI_CONTOH : props.notifikasi;

    const hitung = (...st) => pengajuan.filter((p) => st.includes(p.status)).length;
    const statistik = props.statistik ?? {
        total: pengajuan.length,
        menunggu: hitung('menunggu'),
        diproses: hitung('diproses'),
        selesai: hitung('selesai'),
    };

    const [statusFilter, setStatusFilter] = useState('semua');
    const judulTabel = useRef(null);

    // Pintasan: saring ke "Menunggu Verifikasi" lalu gulir ke tabel.
    const lihatPengajuan = () => {
        setStatusFilter('menunggu');
        const kurangiGerak = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        judulTabel.current?.scrollIntoView({ behavior: kurangiGerak ? 'auto' : 'smooth', block: 'start' });
        judulTabel.current?.focus({ preventScroll: true });
    };

    return (
        <>
            <Head title="Dashboard Pegawai - Praja Hub" />
            <EmployeeLayout aktif="dashboard" judul="Dashboard Pegawai" pegawai={pegawai} notifikasi={notifikasi} notifikasiContoh={notifikasiContoh}>
                <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
                    <ProfileCard pegawai={pegawai} />
                    <QuickActions onLihatPengajuan={lihatPengajuan} />
                </div>

                <StatSection statistik={statistik} contoh={pengajuanContoh && !props.statistik} />

                <RecentRequests pengajuan={pengajuan} contoh={pengajuanContoh} statusFilter={statusFilter} onStatusFilter={setStatusFilter} judulRef={judulTabel} />
            </EmployeeLayout>
        </>
    );
}