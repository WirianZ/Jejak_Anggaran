import { useState } from 'react';
import { Head } from '@inertiajs/react';
import { useForm } from '@inertiajs/react';
import { Pencil } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import { biru, Pesan } from '../../../features/dashboard-pegawai/jenis-surat/bagian';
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
    const { data, setData, put, reset, isDirty, processing } = useForm(desa);
    const bagian = { data, setData, edit };

    const batal = () => { reset(); setEdit(false); };
    const simpan = () => put(URL_PROFIL, { preserveScroll: true, onSuccess: () => setEdit(false) });

    return (
        <EmployeeLayout aktif="profil-desa" judul="Profil Desa" latar={<LatarBatik />}>
            <Head title="Profil Desa" />
            <Pesan />
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#B45309]">Manajemen</p>
                    <h1 className="mt-1 text-2xl font-extrabold tracking-[-0.02em] text-navy sm:text-[28px]">Profil Desa</h1>
                    <p className="mt-1 text-sm text-muted">Kelola identitas resmi desa dan informasi pemerintahan desa.</p>
                </div>
                {!edit && <button type="button" onClick={() => setEdit(true)} className={biru}><Pencil className="h-4 w-4" />Edit Informasi</button>}
            </div>
            <Sampul data={data} />
            <Identitas {...bagian} />
            <Pemerintahan {...bagian} />
            <InfoTambahan {...bagian} />
            {edit && <BilahEdit ubah={isDirty} memproses={processing} onBatal={batal} onSimpan={simpan} />}
        </EmployeeLayout>
    );
}