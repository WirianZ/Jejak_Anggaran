import { useEffect, useMemo, useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import ToastStack, { useToast } from '../../../components/ui/toast';
import ProyekStats from '../../../features/dashboard-pegawai/proyek/proyekstats';
import ProyekFilter, { FILTER_AWAL, adaFilterAktif, saringProyek } from '../../../features/dashboard-pegawai/proyek/proyekfilter';
import ProyekGrid from '../../../features/dashboard-pegawai/proyek/proyekgrid';
import ProyekDeleteModal from '../../../features/dashboard-pegawai/proyek/proyekdeletemodal';
import { ambilPesan, hapusProyek, useProyek } from '../../../features/dashboard-pegawai/proyek/proyekstore';
import { URL_TAMBAH } from '../../../features/dashboard-pegawai/proyek/proyekurl';

const UKURAN_HALAMAN = 6;
let sudahMemuat = false; // skeleton hanya tampil saat pertama kali halaman dibuka

// Proyek Fisik & Audit: daftar proyek. Data dan aksinya masih di sisi layar (proyekstore.js).
export default function DaftarProyek() {
    const { props } = usePage();
    const semua = useProyek();
    const [filter, setFilter] = useState(FILTER_AWAL);
    const [halaman, setHalaman] = useState(1);
    const [memuat, setMemuat] = useState(!sudahMemuat);
    const [dihapus, setDihapus] = useState(null);
    const { toasts, tampil, tutup } = useToast();

    useEffect(() => {
        const pesan = ambilPesan();
        if (pesan) tampil(pesan.pesan, pesan.jenis);
        if (!memuat) return undefined;
        const t = setTimeout(() => {
            sudahMemuat = true;
            setMemuat(false);
        }, 450);
        return () => clearTimeout(t);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const hasil = useMemo(() => saringProyek(semua, filter), [semua, filter]);
    const ubahFilter = (bagian) => {
        setFilter((f) => ({ ...f, ...bagian }));
        setHalaman(1);
    };
    const reset = () => {
        setFilter((f) => ({ ...FILTER_AWAL, urut: f.urut }));
        setHalaman(1);
    };

    const konfirmasiHapus = () => {
        const r = hapusProyek(dihapus.id);
        tampil(r.ok ? `Proyek "${dihapus.nama}" dihapus.` : r.pesan, r.ok ? 'sukses' : 'galat');
        setDihapus(null);
    };

    return (
        <>
            <Head title="Proyek Fisik & Audit - Praja Hub" />
            <EmployeeLayout aktif="proyek-audit" judul="Proyek Fisik & Audit">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-[-0.02em] text-navy">Proyek Fisik &amp; Audit</h1>
                        <p className="mt-1 max-w-2xl text-sm text-body">Pantau pembangunan desa: progres, penggunaan anggaran, dokumentasi, dan laporan audit warga di satu tempat.</p>
                    </div>
                    <Link href={URL_TAMBAH} className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-cta bg-cta px-5 text-sm font-semibold text-white transition-colors hover:border-cta-hover hover:bg-cta-hover focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2">
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        Tambah Proyek
                    </Link>
                </div>

                <p role="note" className="rounded-xl border border-dashed border-primary bg-soft px-4 py-2.5 text-[13px] text-body">
                    <strong className="text-navy">{props.proyek ? 'Aksi belum tersambung ke server.' : 'Data contoh.'}</strong>{' '}
                    Tambah, ubah, dan hapus hanya tersimpan selama halaman tidak dimuat ulang.
                </p>

                <ProyekStats proyek={semua} />
                <ProyekFilter nilai={filter} onUbah={ubahFilter} onReset={reset} jumlah={hasil.length} />
                <ProyekGrid
                    semua={hasil}
                    memuat={memuat}
                    halaman={halaman}
                    ukuran={UKURAN_HALAMAN}
                    onHalaman={setHalaman}
                    onHapus={setDihapus}
                    adaFilter={adaFilterAktif(filter)}
                    onReset={reset}
                />

                <ProyekDeleteModal proyek={dihapus} onBatal={() => setDihapus(null)} onKonfirmasi={konfirmasiHapus} />
                <ToastStack toasts={toasts} onTutup={tutup} />
            </EmployeeLayout>
        </>
    );
}
