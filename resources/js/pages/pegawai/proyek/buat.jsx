import { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { ArrowLeft, SearchX } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import EmptyState from '../../../components/ui/emptystate';
import ToastStack, { useToast } from '../../../components/ui/toast';
import ProyekForm from '../../../features/dashboard-pegawai/proyek/proyekform';
import { tambahProyek, titipPesan, ubahProyek, useProyekById } from '../../../features/dashboard-pegawai/proyek/proyekstore';
import { URL_PROYEK, urlDetail } from '../../../features/dashboard-pegawai/proyek/proyekurl';

// Tambah proyek (tanpa props.id) dan ubah proyek (props.id = id proyek). Form-nya sama.
export default function BuatProyek() {
    const { props } = usePage();
    const id = props.id ?? null;
    const proyek = useProyekById(id);
    const pegawai = props.pegawai?.nama ?? 'Pegawai';
    const [memproses, setMemproses] = useState(false);
    const { toasts, tampil, tutup } = useToast();

    const simpan = (isi) => {
        const hasil = id ? ubahProyek(id, isi, pegawai) : tambahProyek(isi, pegawai);
        if (!hasil.ok) {
            tampil(hasil.pesan, 'galat');
            return hasil;
        }
        titipPesan(hasil.pesan);
        setMemproses(true);
        router.visit(urlDetail(hasil.id ?? id));
        return hasil;
    };
    const batal = () => router.visit(id ? urlDetail(id) : URL_PROYEK);

    const tidakAda = id && !proyek;
    const judul = id ? 'Ubah Proyek' : 'Tambah Proyek';

    return (
        <>
            <Head title={`${judul} - Proyek Fisik & Audit`} />
            <EmployeeLayout aktif="proyek-audit" judul="Proyek Fisik & Audit">
                <Link href={id && proyek ? urlDetail(id) : URL_PROYEK} className="inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-cta hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    {id && proyek ? 'Kembali ke detail proyek' : 'Kembali ke daftar proyek'}
                </Link>

                {tidakAda ? (
                    <div className="rounded-2xl border border-line bg-white shadow-sm">
                        <EmptyState ikon={SearchX} judul="Proyek tidak ditemukan" deskripsi="Proyek ini mungkin sudah dihapus atau alamatnya salah." aksi={<Link href={URL_PROYEK} className="inline-flex h-10 items-center rounded-xl border border-cta bg-cta px-4 text-sm font-semibold text-white hover:bg-cta-hover">Ke daftar proyek</Link>} />
                    </div>
                ) : (
                    <>
                        <div>
                            <h1 className="text-2xl font-bold tracking-[-0.02em] text-navy">{judul}</h1>
                            <p className="mt-1 text-sm text-body">{id ? `Perbarui informasi ${proyek.nama}.` : 'Isi informasi proyek fisik desa yang akan dipantau.'}</p>
                        </div>
                        <ProyekForm key={id ?? 'baru'} awal={proyek} memproses={memproses} onSimpan={simpan} onBatal={batal} />
                    </>
                )}
                <ToastStack toasts={toasts} onTutup={tutup} />
            </EmployeeLayout>
        </>
    );
}
