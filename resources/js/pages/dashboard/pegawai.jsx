import { router } from '@inertiajs/react';

export default function DashboardPegawai({ user }) {
    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold">Dashboard Pegawai</h1>
            <p>Halo, {user.nama_lengkap} ({user.role})</p>
            <button onClick={() => router.post('/logout')}
                className="mt-4 bg-red-600 text-white rounded px-4 py-2">
                Keluar
            </button>
        </div>
    );
}