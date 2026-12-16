import { useEffect, useMemo, useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Info, Plus } from 'lucide-react';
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

// Proyek Fisik & Audit: daftar proyek tersambung ke server (fallback lokal bila props.daftarProyek tidak dikirim).
export default function DaftarProyek() {
    const { props } = usePage();
    const modeServer = Array.isArray(props.daftarProyek);
    const semua = useProyek();
    const [filter, setFilter] = useState(FILTER_AWAL);
    const [halaman, setHalaman] = useState(1);
    const [memuat, setMemuat] = useState(!sudahMemuat);
    const [dihapus, setDihapus] = useState(null);
    const { toasts, tampil, tutup } = useToast();

    useEffect(() => {
        const pesan = ambilPesan();
        if (pesan) tampil(pesan.pesan, pesan.jenis);
        if (props.flash?.sukses) tampil(props.flash.sukses, 'sukses');
        if (props.flash?.galat) tampil(props.flash.galat, 'galat');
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
        if (!dihapus) return;
        if (!modeServer) {
            const r = hapusProyek(dihapus.id);
            tampil(r.ok ? `Proyek "${dihapus.nama}" dihapus.` : r.pesan, r.ok ? 'sukses' : 'galat');
            setDihapus(null);
            return;
        }
        const target = dihapus;
        setDihapus(null);
        router.delete(`${URL_PROYEK}/${target.id}`, {
            preserveScroll: true,
            onSuccess: (page) => {
                const flash = page.props?.flash;
                if (flash?.galat) tampil(flash.galat, 'galat');
                else tampil(flash?.sukses || `Proyek "${target.nama}" dihapus.`, 'sukses');
            },
            onError: () => tampil('Gagal menghapus proyek.', 'galat'),
        });
    };

    return (
        <>
            <Head title="Proyek Fisik & Audit - Praja Hub" />
            <EmployeeLayout aktif="proyek-audit" judul="Proyek Fisik & Audit">
                <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                                Proyek Fisik &amp; Audit
                            </h1>
                            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                                Pembangunan Desa
                            </span>
                        </div>
                        <p className="mt-1 max-w-2xl text-xs text-slate-500 sm:text-[13px]">
                            Pantau pembangunan desa: progres fisik, penggunaan anggaran, dokumentasi, dan laporan audit warga di satu tempat.
                        </p>
                    </div>
                    <Link
                        href={URL_TAMBAH}
                        className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/40 focus-visible:ring-offset-2 sm:h-9 sm:w-auto sm:text-[13px]"
                    >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        Tambah Proyek
                    </Link>
                </header>

                {!modeServer && (
                    <p role="note" className="flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-amber-800 sm:px-4">
                        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                        <span>
                            <strong className="font-semibold text-amber-900">Data contoh.</strong>{' '}
                            Tambah, ubah, dan hapus hanya tersimpan selama halaman tidak dimuat ulang.
                        </span>
                    </p>
                )}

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
