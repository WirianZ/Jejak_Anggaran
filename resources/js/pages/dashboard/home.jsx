import { Head } from '@inertiajs/react';
import DashboardNavbar from '../../components/dashboard/dashboardnavbar';

// Dashboard (tampilan saja): navbar sudah ada, isi halaman masih kosong.
export default function DashboardHome() {
    return (
        <>
            <Head title="Dashboard - Praja Hub" />
            <DashboardNavbar />

            <main className="min-h-[calc(100dvh-56px)] bg-canvas">
                <div className="mx-auto max-w-[1280px] px-5 py-8 sm:px-10">
                    <h1 className="sr-only">Dashboard</h1>

                    {/* Area isi dashboard: tambahkan komponen di sini. */}
                    <div className="grid min-h-[420px] place-items-center rounded-3xl border-2 border-dashed border-edge bg-white/60 p-8 text-center">
                        <p className="max-w-xs text-[15px] leading-relaxed text-muted">
                            Area isi dashboard. Konten akan ditambahkan di sini.
                        </p>
                    </div>
                </div>
            </main>
        </>
    );
}