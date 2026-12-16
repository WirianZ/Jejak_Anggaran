import { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import SearchInput from '../../../components/ui/searchinput';
import { Pesan } from '../../../features/dashboard-pegawai/jenis-surat/bagian';
import { URL_DUSUN } from '../../../features/dashboard-pegawai/wilayah-dusun/konstanta';
import Ringkasan from '../../../features/dashboard-pegawai/wilayah-dusun/ringkasan';
import TabelDusun from '../../../features/dashboard-pegawai/wilayah-dusun/tabeldusun';
import LatarPeta from '../../../features/dashboard-pegawai/wilayah-dusun/latarpeta';

export default function WilayahDusun({ dusun }) {
    const [cari, setCari] = useState('');
    const q = cari.toLowerCase();
    const tampil = dusun.filter((d) => d.nama.toLowerCase().includes(q) || (d.kepala?.nama ?? '').toLowerCase().includes(q));

    return (
        <EmployeeLayout aktif="wilayah-dusun" judul="Wilayah Dusun" latar={<LatarPeta />}>
            <Head title="Wilayah Dusun - PrajaHub" />
            <Pesan />

            <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                        <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                            Manajemen Wilayah Dusun
                        </h1>
                        <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                            Data Wilayah
                        </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 sm:text-[13px]">
                        Kelola data dusun, kepala dusun, dan pembagian RT/RW di Desa Sukamaju.
                    </p>
                </div>
                <Link
                    href={`${URL_DUSUN}/tambah`}
                    className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/40 focus-visible:ring-offset-2 sm:h-9 sm:w-auto"
                >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    Tambah Dusun
                </Link>
            </header>

            <Ringkasan dusun={dusun} />

            <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div>
                    <h2 className="text-[15px] font-bold tracking-tight text-slate-900">Daftar Dusun</h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                        {dusun.length ? `${dusun.length} dusun terdaftar` : 'Belum ada dusun terdaftar'}
                    </p>
                </div>
                {dusun.length > 0 && (
                    <SearchInput
                        value={cari}
                        onChange={setCari}
                        placeholder="Cari nama dusun atau kepala dusun"
                        className="w-full sm:w-72"
                    />
                )}
            </div>

            <TabelDusun dusun={tampil} adaData={dusun.length > 0} cari={cari} />
        </EmployeeLayout>
    );
}
