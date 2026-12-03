import { Head } from '@inertiajs/react';
import DashboardNavbar from '../../components/dashboard/dashboardnavbar';
import PartisipasiSection from './wargadashboard/partisipasisection';

export default function DashboardWarga() {
    return (
        <>
            <Head title="Dashboard Warga - Praja Hub" />
            <DashboardNavbar />

            <main className="min-h-[calc(100dvh-56px)] bg-surface">
                <div className="mx-auto max-w-[1280px] space-y-12 px-5 py-8 sm:px-10">
                    {/* Section 1: letakkan di sini */}
                    <PartisipasiSection />
                </div>
            </main>
        </>
    );
}