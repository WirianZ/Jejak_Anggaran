import { Head, usePage } from '@inertiajs/react';
import DashboardNavbar from '../../components/layout/dashboardnavbar';
import ProfilSection from '../../features/dashboard-warga/profil/profilsection';
import SuratSection from '../../features/dashboard-warga/surat/suratsection';
import PartisipasiSection from '../../features/dashboard-warga/partisipasi/partisipasisection';
import { PENGGUNA_CONTOH, SURAT_CONTOH } from '../../features/dashboard-warga/surat/suratdata';

export default function DashboardWarga() {
    const { props } = usePage();
    const user = props.auth?.user ? { nik: '', no_kk: '', ...props.auth.user } : PENGGUNA_CONTOH;
    const surat = props.surat ?? [];

    return (
        <>
            <Head title="Dashboard Warga - Praja Hub" />
            <DashboardNavbar halaman="dashboard" />

            <main className="min-h-[calc(100dvh-56px)] bg-surface">
                <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6">
                    <div className="space-y-5">
                        <ProfilSection user={user} />
                        <SuratSection surat={surat} jenisSurat={props.jenisSurat ?? []} />
                    </div>

                    <PartisipasiSection projects={props.proyek ?? []} submitUrl="/dashboard/warga/laporan" />
                </div>
            </main>
        </>
    );
}