import { useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import EmployeeLayout from '../../components/layout/employeelayout';
import LatarDasbor from '../../features/dashboard-pegawai/dashboard/latardasbor';
import KartuProfil from '../../features/dashboard-pegawai/dashboard/kartuprofil';
import Perhatian from '../../features/dashboard-pegawai/dashboard/perhatian';
import StatSection from '../../features/dashboard-pegawai/dashboard/statsection';
import QuickActions from '../../features/dashboard-pegawai/dashboard/quickactions';
import RecentRequests from '../../features/dashboard-pegawai/dashboard/recentrequests';
import { BatangJenis, DonatStatus, GrafikTren } from '../../features/dashboard-pegawai/dashboard/grafik';
import { panel } from '../../features/dashboard-pegawai/dashboard/gaya';

const STATISTIK_KOSONG = { total: 0, menunggu: 0, diproses: 0, selesai: 0, perbaikan: 0, ditolak: 0, diverifikasi: 0, ttd: 0 };
const ANALITIK_KOSONG = { tren: [], perJenis: [], masukHariIni: 0, bulanIni: 0, bulanLalu: 0, terlambat: 0, terlama: null };

const Kotak = ({ judul, ket, children, className = '' }) => (
    <section className={`${panel} p-5 sm:p-6 ${className}`}>
        <h2 className="text-lg font-bold tracking-[-0.01em] text-navy">{judul}</h2>
        <p className="text-[13px] text-body">{ket}</p>
        <div className="mt-4">{children}</div>
    </section>
);

// Dashboard pegawai. Semua data dari server (PegawaiController@dashboard dan data bersama HandleInertiaRequests):
//   props.pegawai    -> { nama, jabatan, status, email, nik, no_hp, bergabung, foto }
//   props.pengajuan  -> [{ id, nomor, pemohon, jenis, tanggal: 'YYYY-MM-DD', status }]
//   props.statistik  -> { total, menunggu, diproses, selesai, perbaikan, ditolak, diverifikasi, ttd }
//   props.analitik   -> { tren, perJenis, masukHariIni, bulanIni, bulanLalu, terlambat, terlama }
export default function DashboardPegawai() {
    const { props } = usePage();
    const pegawai = props.pegawai ?? { nama: 'Pegawai', role: 'Pegawai', foto: null };
    const pengajuan = props.pengajuan ?? [];
    const statistik = { ...STATISTIK_KOSONG, ...(props.statistik ?? {}) };
    const analitik = { ...ANALITIK_KOSONG, ...(props.analitik ?? {}) };

    const [statusFilter, setStatusFilter] = useState('semua');

    return (
        <>
            <Head title="Dashboard Pegawai - Praja Hub" />
            <EmployeeLayout aktif="dashboard" judul="Dashboard Pegawai" latar={<LatarDasbor />}>
                <h1 className="sr-only">Dashboard Pegawai</h1>

                <KartuProfil pegawai={pegawai} masukHariIni={analitik.masukHariIni} />
                <Perhatian analitik={analitik} menunggu={statistik.menunggu} />
                <StatSection statistik={statistik} analitik={analitik} />

                <div className="grid gap-4 lg:grid-cols-[1.7fr_1fr]">
                    <Kotak judul="Pengajuan Masuk" ket="Jumlah pengajuan surat per hari selama 14 hari terakhir.">
                        <GrafikTren tren={analitik.tren} />
                    </Kotak>
                    <Kotak judul="Komposisi Status" ket="Posisi seluruh pengajuan saat ini.">
                        <DonatStatus statistik={statistik} />
                    </Kotak>
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                    <Kotak judul="Surat Paling Sering Diajukan" ket="Lima jenis surat dengan pengajuan terbanyak.">
                        <BatangJenis perJenis={analitik.perJenis} />
                    </Kotak>
                    <QuickActions menunggu={statistik.menunggu} />
                </div>

                <RecentRequests pengajuan={pengajuan} contoh={false} statusFilter={statusFilter} onStatusFilter={setStatusFilter} />
            </EmployeeLayout>
        </>
    );
}
