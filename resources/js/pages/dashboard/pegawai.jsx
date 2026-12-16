import { useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { CheckCircle2, Clock, ExternalLink } from 'lucide-react';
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
    <section className={`${panel} flex flex-col p-4 sm:p-5 ${className}`}>
        <div className="border-b border-slate-100 pb-3">
            <h2 className="text-[15px] font-bold tracking-tight text-slate-900">{judul}</h2>
            <p className="mt-0.5 text-xs text-slate-500">{ket}</p>
        </div>
        <div className="mt-4 flex-1">{children}</div>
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
            <Head title="Dashboard Pegawai - PrajaHub" />
            <EmployeeLayout aktif="dashboard" judul="Dashboard Pegawai" latar={<LatarDasbor />}>
                <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                                Dashboard Pegawai
                            </h1>
                            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                                Ringkasan Layanan
                            </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500 sm:text-[13px]">
                            Pantau antrean surat, tren pengajuan, dan kinerja pelayanan desa dalam satu tampilan.
                        </p>
                    </div>
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-2.5 shrink-0">
                        <span
                            className={`inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-semibold sm:h-9 sm:w-auto ${
                                statistik.menunggu > 0
                                    ? 'border-amber-200 bg-amber-50 text-amber-700'
                                    : 'border-emerald-200 bg-emerald-50 text-emerald-700'
                            }`}
                        >
                            {statistik.menunggu > 0 ? (
                                <>
                                    <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                    <span className="tabular-nums">{statistik.menunggu} Perlu Verifikasi</span>
                                </>
                            ) : (
                                <>
                                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                    <span>Semua Terverifikasi</span>
                                </>
                            )}
                        </span>
                        <Link
                            href="/"
                            className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30 sm:h-9 sm:w-auto sm:px-3.5"
                        >
                            <span>Portal Publik</span>
                            <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        </Link>
                    </div>
                </header>

                <KartuProfil pegawai={pegawai} masukHariIni={analitik.masukHariIni} />
                <StatSection statistik={statistik} analitik={analitik} />
                <Perhatian analitik={analitik} menunggu={statistik.menunggu} />

                <div className="grid grid-cols-1 gap-4 sm:gap-5 xl:grid-cols-[1.65fr_1fr]">
                    <Kotak judul="Pengajuan Masuk" ket="Jumlah pengajuan surat per hari selama 14 hari terakhir.">
                        <GrafikTren tren={analitik.tren} />
                    </Kotak>
                    <Kotak judul="Komposisi Status" ket="Distribusi status seluruh pengajuan saat ini.">
                        <DonatStatus statistik={statistik} />
                    </Kotak>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2">
                    <Kotak judul="Surat Paling Sering Diajukan" ket="Lima jenis surat dengan jumlah pengajuan terbanyak.">
                        <BatangJenis perJenis={analitik.perJenis} />
                    </Kotak>
                    <QuickActions menunggu={statistik.menunggu} />
                </div>

                <RecentRequests pengajuan={pengajuan} contoh={false} statusFilter={statusFilter} onStatusFilter={setStatusFilter} />
            </EmployeeLayout>
        </>
    );
}
