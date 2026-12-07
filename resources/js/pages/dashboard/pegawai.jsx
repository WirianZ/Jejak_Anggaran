import { useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import EmployeeLayout from '../../components/layout/employeelayout';
import ProfileCard from '../../features/dashboard-pegawai/dashboard/profilecard';
import QuickActions from '../../features/dashboard-pegawai/dashboard/quickactions';
import StatSection from '../../features/dashboard-pegawai/dashboard/statsection';
import RecentRequests from '../../features/dashboard-pegawai/dashboard/recentrequests';

// Dashboard pegawai. Semua data dari server:
//   props.pegawai   (bersama)  -> profil pegawai
//   props.pengajuan            -> [{ id, nomor, pemohon, jenis, tanggal: 'YYYY-MM-DD', status }]
//   props.statistik            -> { total, menunggu, diproses, selesai }
export default function DashboardPegawai() {
    const { props } = usePage();
    const pegawai = props.pegawai;
    const pengajuan = props.pengajuan ?? [];
    const statistik = props.statistik ?? { total: 0, menunggu: 0, diproses: 0, selesai: 0 };

    const [statusFilter, setStatusFilter] = useState('semua');

    return (
        <>
            <Head title="Dashboard Pegawai - Praja Hub" />
            <EmployeeLayout aktif="dashboard" judul="Dashboard Pegawai">
                <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
                    <ProfileCard pegawai={pegawai} />
                    <QuickActions />
                </div>

                <StatSection statistik={statistik} contoh={false} />

                <RecentRequests pengajuan={pengajuan} contoh={false} statusFilter={statusFilter} onStatusFilter={setStatusFilter} />
            </EmployeeLayout>
        </>
    );
}
