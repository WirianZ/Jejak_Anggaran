import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import Dialog from '../../../components/ui/dialog';
import { URL_DUSUN } from '../../../features/dashboard-pegawai/wilayah-dusun/konstanta';
import LatarPeta from '../../../features/dashboard-pegawai/wilayah-dusun/latarpeta';
import InfoDusun from '../../../features/dashboard-pegawai/wilayah-dusun/infodusun';
import StrukturRtRw from '../../../features/dashboard-pegawai/wilayah-dusun/strukturrtrw';
import KepalaDusun from '../../../features/dashboard-pegawai/wilayah-dusun/kepaladusun';
import StatistikPenduduk from '../../../features/dashboard-pegawai/wilayah-dusun/statistikpenduduk';
import RiwayatPerubahan from '../../../features/dashboard-pegawai/wilayah-dusun/riwayatperubahan';

export default function DetailDusun({ dusun }) {
    const [bukaHapus, setBukaHapus] = useState(false);

    return (
        <EmployeeLayout aktif="wilayah-dusun" judul="Wilayah Dusun" latar={<LatarPeta />}>
            <Head title={`Dusun ${dusun.nama} - PrajaHub`} />

            <Link
                href={URL_DUSUN}
                className="inline-flex h-9 w-fit items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30"
            >
                <ArrowLeft className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                Kembali ke Wilayah Dusun
            </Link>

            <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">Detail Dusun</h1>
                    <p className="mt-1 text-xs text-slate-500 sm:text-[13px]">Lihat informasi wilayah, susunan RT/RW, dan riwayat pemutakhiran data.</p>
                </div>
                <div className="flex flex-col gap-2 sm:flex-row">
                    <Link
                        href={`${URL_DUSUN}/${dusun.id}/edit`}
                        className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 active:bg-blue-800 sm:h-9 sm:w-auto"
                    >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        Edit Dusun
                    </Link>
                    <button
                        type="button"
                        onClick={() => setBukaHapus(true)}
                        className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 text-xs font-semibold text-rose-700 transition-colors hover:border-rose-300 hover:bg-rose-100 sm:h-9 sm:w-auto"
                    >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Hapus
                    </button>
                </div>
            </header>

            <div className="grid items-start gap-5 lg:grid-cols-[1fr_320px]">
                <div className="space-y-5">
                    <InfoDusun dusun={dusun} />
                    <StrukturRtRw dusun={dusun} />
                </div>
                <div className="space-y-5">
                    <KepalaDusun dusun={dusun} />
                    <StatistikPenduduk dusun={dusun} />
                    <RiwayatPerubahan riwayat={dusun.riwayat} />
                </div>
            </div>
            <Dialog open={bukaHapus} onClose={() => setBukaHapus(false)} judul="Hapus dusun?" lebar="max-w-md">
                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                    Semua data RT/RW di <strong className="text-slate-900">Dusun {dusun.nama}</strong> akan dihapus permanen.
                </p>
                <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                    <button type="button" onClick={() => setBukaHapus(false)} className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50">Batal</button>
                    <button
                        type="button"
                        onClick={() => router.delete(`${URL_DUSUN}/${dusun.id}`)}
                        className="inline-flex h-9 items-center justify-center rounded-xl bg-rose-600 px-4 text-xs font-semibold text-white hover:bg-rose-700"
                    >
                        Hapus Dusun
                    </button>
                </div>
            </Dialog>
        </EmployeeLayout>
    );
}
