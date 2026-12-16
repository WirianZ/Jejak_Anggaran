import { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { ArrowLeft, SearchX } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import EmptyState from '../../../components/ui/emptystate';
import ToastStack, { useToast } from '../../../components/ui/toast';
import ProyekForm from '../../../features/dashboard-pegawai/proyek/proyekform';
import { tambahProyek, titipPesan, ubahProyek, useProyekById } from '../../../features/dashboard-pegawai/proyek/proyekstore';
import { URL_PROYEK, urlDetail } from '../../../features/dashboard-pegawai/proyek/proyekurl';

const galatPertama = (errors) => Object.values(errors ?? {})[0] || 'Gagal menyimpan proyek.';

// Tambah proyek (tanpa props.id) dan ubah proyek (props.id = id proyek). Form-nya sama.
export default function BuatProyek() {
    const { props } = usePage();
    const id = props.id ?? null;
    const modeServer = !id || Array.isArray(props.daftarProyek);
    const proyek = useProyekById(id);
    const pegawai = props.pegawai?.nama ?? 'Pegawai';
    const [memproses, setMemproses] = useState(false);
    const { toasts, tampil, tutup } = useToast();

    const simpan = (isi, onGagal) => {
        if (!modeServer) {
            const hasil = id ? ubahProyek(id, isi, pegawai) : tambahProyek(isi, pegawai);
            if (!hasil.ok) {
                tampil(hasil.pesan, 'galat');
                return hasil;
            }
            titipPesan(hasil.pesan);
            setMemproses(true);
            router.visit(urlDetail(hasil.id ?? id));
            return hasil;
        }

        const data = new FormData();
        ['nama', 'kategori', 'deskripsi', 'lokasi', 'dusun', 'anggaran', 'sumberDana', 'tahun', 'terpakai', 'mulai', 'target', 'status', 'progres', 'kontraktor', 'volume', 'lat', 'lng'].forEach((k) => {
            data.append(k, String(isi[k] ?? ''));
        });

        if (isi.fotoFile) data.append('foto', isi.fotoFile);
        (isi.galeri ?? []).forEach((g) => {
            if (g.file) data.append('galeri[]', g.file);
        });

        data.append('dokumen_sinkron', '1');
        (isi.dokumen ?? []).forEach((d) => {
            if (d.file) data.append('dokumen_baru[]', d.file);
            else if (d.id) data.append('dokumen_simpan[]', d.id);
        });

        if (id) data.append('_method', 'put');

        setMemproses(true);
        router.post(id ? `${URL_PROYEK}/${id}` : URL_PROYEK, data, {
            forceFormData: true,
            onSuccess: (page) => {
                if (page.props?.flash?.galat) {
                    tampil(page.props.flash.galat, 'galat');
                    setMemproses(false);
                    onGagal?.();
                }
            },
            onError: (errors) => {
                tampil(galatPertama(errors), 'galat');
                setMemproses(false);
                onGagal?.();
            },
        });
        return { ok: true };
    };
    const batal = () => router.visit(id ? urlDetail(id) : URL_PROYEK);

    const tidakAda = id && !proyek;
    const judul = id ? 'Ubah Proyek' : 'Tambah Proyek';

    return (
        <>
            <Head title={`${judul} - Proyek Fisik & Audit`} />
            <EmployeeLayout aktif="proyek-audit" judul="Proyek Fisik & Audit">
                <Link href={id && proyek ? urlDetail(id) : URL_PROYEK} className="inline-flex h-9 w-fit items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30">
                    <ArrowLeft className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    {id && proyek ? 'Kembali ke detail proyek' : 'Kembali ke daftar proyek'}
                </Link>

                {tidakAda ? (
                    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <EmptyState ikon={SearchX} judul="Proyek tidak ditemukan" deskripsi="Proyek ini mungkin sudah dihapus atau alamatnya salah." aksi={<Link href={URL_PROYEK} className="inline-flex h-10 items-center rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-700">Ke daftar proyek</Link>} />
                    </div>
                ) : (
                    <>
                        <div>
                            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">{judul}</h1>
                            <p className="mt-1 text-xs text-slate-500 sm:text-[13px]">{id ? `Perbarui informasi ${proyek.nama}.` : 'Isi informasi proyek fisik desa yang akan dipantau.'}</p>
                        </div>
                        <ProyekForm key={id ?? 'baru'} awal={proyek} opsiDusun={props.opsiDusun} memproses={memproses} onSimpan={simpan} onBatal={batal} />
                    </>
                )}
                <ToastStack toasts={toasts} onTutup={tutup} />
            </EmployeeLayout>
        </>
    );
}
