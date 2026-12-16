import { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import { AlertTriangle, Pencil } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import { Pesan } from '../../../features/dashboard-pegawai/jenis-surat/bagian';
import { URL_PROFIL } from '../../../features/dashboard-pegawai/profil-desa/konstanta';
import Sampul from '../../../features/dashboard-pegawai/profil-desa/sampul';
import Identitas from '../../../features/dashboard-pegawai/profil-desa/identitas';
import Pemerintahan from '../../../features/dashboard-pegawai/profil-desa/pemerintahan';
import InfoTambahan from '../../../features/dashboard-pegawai/profil-desa/infotambahan';
import BilahEdit from '../../../features/dashboard-pegawai/profil-desa/bilahedit';
import LatarBatik from '../../../features/dashboard-pegawai/profil-desa/latarbatik';

// Komponen dibuat ulang (key) setiap data dari server berubah, sehingga "Batal" selalu kembali ke data tersimpan.
export default function ProfilDesa({ desa }) {
    return <IsiProfil key={JSON.stringify(desa)} desa={desa} />;
}

function IsiProfil({ desa }) {
    const [edit, setEdit] = useState(false);
    const { data, setData, put, reset, isDirty, processing, errors } = useForm(desa);
    const bagian = { data, setData, edit, errors };
    const galatPertama = Object.values(errors)[0];

    const batal = () => { reset(); setEdit(false); };
    const simpan = () => put(URL_PROFIL, { preserveScroll: true, onSuccess: () => setEdit(false) });

    return (
        <EmployeeLayout aktif="profil-desa" judul="Profil Desa" latar={<LatarBatik />}>
            <Head title="Profil Desa - PrajaHub" />
            <Pesan />

            <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                        <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                            Profil Desa
                        </h1>
                        <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                            {edit ? 'Mode Edit' : 'Manajemen Desa'}
                        </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 sm:text-[13px]">
                        Kelola identitas resmi desa, susunan pemerintahan, visi misi, dan batas wilayah.
                    </p>
                </div>

                {!edit && (
                    <button
                        type="button"
                        onClick={() => setEdit(true)}
                        className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/40 focus-visible:ring-offset-2 sm:h-9 sm:w-auto"
                    >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        Edit Informasi
                    </button>
                )}
            </header>

            {galatPertama && (
                <p role="alert" className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700 sm:text-[13px]">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{galatPertama}</span>
                </p>
            )}

            <Sampul data={data} />
            <Identitas {...bagian} />
            <Pemerintahan {...bagian} />
            <InfoTambahan {...bagian} />
            {edit && <BilahEdit ubah={isDirty} memproses={processing} onBatal={batal} onSimpan={simpan} />}
        </EmployeeLayout>
    );
}
