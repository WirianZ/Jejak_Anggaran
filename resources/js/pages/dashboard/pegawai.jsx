import { Head } from '@inertiajs/react';
import DashboardNavbar from '../../components/dashboard/dashboardnavbar';

// Dashboard pegawai (placeholder): navbar sudah ada, isi halaman masih kosong.
export default function DashboardPegawai({ user }) {
    return (
        <>
            <Head title="Dashboard Pegawai - Praja Hub" />
            <DashboardNavbar />

            <main className="min-h-[calc(100dvh-56px)] bg-canvas">
                <div className="mx-auto max-w-[1280px] px-5 py-8 sm:px-10">
                    <h1 className="text-2xl font-extrabold tracking-[-0.02em] text-navy">
                        Dashboard Pegawai
                    </h1>
                    <p className="mt-1 text-[15px] text-body">Halo, {user?.nama_lengkap}</p>

                    {/* Area isi dashboard pegawai: tambahkan komponen di sini. */}
                    <div className="mt-6 grid min-h-[420px] place-items-center rounded-3xl border-2 border-dashed border-line bg-white/60 p-8 text-center">
                        <p className="max-w-xs text-[15px] leading-relaxed text-body">
                            Area isi dashboard pegawai. Konten akan ditambahkan di sini.
                        </p>
                    </div>
                </div>
            </main>
        </>
    );
}