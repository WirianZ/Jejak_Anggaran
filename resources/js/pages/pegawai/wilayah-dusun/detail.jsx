import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Pencil } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import { biru } from '../../../features/dashboard-pegawai/jenis-surat/bagian';
import { URL_DUSUN } from '../../../features/dashboard-pegawai/wilayah-dusun/konstanta';
import LatarPeta from '../../../features/dashboard-pegawai/wilayah-dusun/latarpeta';
import InfoDusun from '../../../features/dashboard-pegawai/wilayah-dusun/infodusun';
import StrukturRtRw from '../../../features/dashboard-pegawai/wilayah-dusun/strukturrtrw';
import KepalaDusun from '../../../features/dashboard-pegawai/wilayah-dusun/kepaladusun';
import StatistikPenduduk from '../../../features/dashboard-pegawai/wilayah-dusun/statistikpenduduk';
import RiwayatPerubahan from '../../../features/dashboard-pegawai/wilayah-dusun/riwayatperubahan';

export default function DetailDusun({ dusun }) {
    return (
        <EmployeeLayout aktif="wilayah-dusun" judul="Wilayah Dusun" latar={<LatarPeta />}>
            <Head title={`Dusun ${dusun.nama}`} />
            <Link href={URL_DUSUN} className="inline-flex items-center gap-1.5 text-sm font-semibold text-cta"><ArrowLeft className="h-4 w-4" />Kembali ke Wilayah Dusun</Link>
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-navy">Detail Dusun</h1>
                    <p className="mt-1 text-sm text-muted">Lihat informasi wilayah, susunan RT/RW, dan riwayat pemutakhiran data.</p>
                </div>
                <Link href={`${URL_DUSUN}/${dusun.id}/edit`} className={biru}><Pencil className="h-4 w-4" />Edit Dusun</Link>
            </div>
            <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
                <div className="space-y-6"><InfoDusun dusun={dusun} /><StrukturRtRw dusun={dusun} /></div>
                <div className="space-y-6"><KepalaDusun dusun={dusun} /><StatistikPenduduk dusun={dusun} /><RiwayatPerubahan riwayat={dusun.riwayat} /></div>
            </div>
        </EmployeeLayout>
    );
}