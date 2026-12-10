import { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import SearchInput from '../../../components/ui/searchinput';
import { biru, Pesan } from '../../../features/dashboard-pegawai/jenis-surat/bagian';
import { URL_DUSUN } from '../../../features/dashboard-pegawai/wilayah-dusun/konstanta';
import Ringkasan from '../../../features/dashboard-pegawai/wilayah-dusun/ringkasan';
import TabelDusun from '../../../features/dashboard-pegawai/wilayah-dusun/tabeldusun';

export default function WilayahDusun({ dusun }) {
    const [cari, setCari] = useState('');
    const q = cari.toLowerCase();
    const tampil = dusun.filter((d) => d.nama.toLowerCase().includes(q) || (d.kepala?.nama ?? '').toLowerCase().includes(q));

    return (
        <EmployeeLayout aktif="wilayah-dusun" judul="Wilayah Dusun">
            <Head title="Wilayah Dusun" />
            <Pesan />
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-navy">Manajemen Wilayah Dusun</h1>
                    <p className="mt-1 text-sm text-muted">Kelola data dusun, kepala dusun, dan pembagian RT/RW di Desa Sukamaju.</p>
                </div>
                <Link href={`${URL_DUSUN}/tambah`} className={biru}><Plus className="h-4 w-4" />Tambah Dusun</Link>
            </div>
            <Ringkasan dusun={dusun} />
            <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h2 className="text-lg font-bold text-navy">Daftar Dusun</h2>
                    <p className="text-xs text-muted">{dusun.length ? `${dusun.length} dusun terdaftar` : 'Belum ada dusun terdaftar'}</p>
                </div>
                {dusun.length > 0 && <SearchInput value={cari} onChange={setCari} placeholder="Cari nama dusun atau kepala dusun" className="w-full sm:w-72" />}
            </div>
            <TabelDusun dusun={tampil} adaData={dusun.length > 0} cari={cari} />
        </EmployeeLayout>
    );
}