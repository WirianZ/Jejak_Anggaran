import { Head, Link, usePage } from '@inertiajs/react';
import { ExternalLink } from 'lucide-react';
import DashboardNavbar from '../../components/layout/dashboardnavbar';
import ProfilSection from '../../features/dashboard-warga/profil/profilsection';
import SuratSection from '../../features/dashboard-warga/surat/suratsection';
import PartisipasiSection from '../../features/dashboard-warga/partisipasi/partisipasisection';
import RiwayatPengaduan from '../../features/dashboard-warga/pengaduan/riwayatpengaduan';
import { PENGGUNA_CONTOH } from '../../features/dashboard-warga/surat/suratdata';

export default function DashboardWarga() {
    const { props } = usePage();
    const user = props.auth?.user ? { nik: '', no_kk: '', ...props.auth.user } : PENGGUNA_CONTOH;
    const surat = props.surat ?? [];

    return (
        <>
            <Head title="Dashboard Warga - PrajaHub" />
            <DashboardNavbar halaman="dashboard" />

            <main className="min-h-[calc(100dvh-64px)] bg-slate-100/80 text-slate-800">
                <div className="mx-auto max-w-6xl space-y-5 px-3.5 py-5 sm:space-y-6 sm:px-6 sm:py-8 lg:px-8">
                    <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                                <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                                    Portal Warga Mandiri
                                </h1>
                                <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                                    Warga Terverifikasi
                                </span>
                            </div>
                            <p className="mt-1 text-xs text-slate-500 sm:text-[13px]">
                                Ajukan surat desa secara mandiri, pantau status berkas, dan ikut mengawasi pembangunan desa.
                            </p>
                        </div>
                        <Link
                            href="/"
                            className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/40 sm:h-9 sm:w-auto sm:px-3.5"
                        >
                            <span>Portal Publik</span>
                            <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        </Link>
                    </header>

                    <ProfilSection user={user} />
                    <SuratSection surat={surat} jenisSurat={props.jenisSurat ?? []} />
                    <PartisipasiSection projects={props.proyek ?? []} submitUrl="/dashboard/warga/laporan" />
                    <RiwayatPengaduan daftar={props.pengaduan ?? []} />
                </div>
            </main>
        </>
    );
}