import { useEffect, useRef, useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { FileSearch, SearchX } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import Pagination from '../../../components/ui/pagination';
import EmptyState from '../../../components/ui/emptystate';
import RingkasanMeja from '../../../features/dashboard-pegawai/surat/ringkasanmeja';
import FilterMeja from '../../../features/dashboard-pegawai/surat/filtermeja';
import TabelPengajuan from '../../../features/dashboard-pegawai/surat/tabelpengajuan';
import { URL_MEJA, tombolKecil } from '../../../features/dashboard-pegawai/surat/gaya';

// Meja Kerja Surat: seluruh filter (kata kunci, jenis, status, rentang tanggal, dan halaman)
// diproses di server (ManajemenSuratController@index).
export default function MejaKerjaSurat({ pengajuan, paginasi, filter, opsiJenis, hitung }) {
    const [kata, setKata] = useState(filter.q ?? '');

    const muat = (ubah) => {
        const params = {
            q: kata,
            status: filter.status,
            jenis: filter.jenis,
            dari: filter.dari,
            sampai: filter.sampai,
            proses_dari: filter.proses_dari,
            proses_sampai: filter.proses_sampai,
            ...ubah,
        };
        Object.keys(params).forEach((k) => {
            if (params[k] == null || params[k] === '' || params[k] === 'semua') delete params[k];
        });
        router.get(URL_MEJA, params, { preserveState: true, preserveScroll: true, replace: true });
    };

    // Pencarian dikirim setelah berhenti mengetik sebentar.
    const awal = useRef(true);
    useEffect(() => {
        if (awal.current) {
            awal.current = false;
            return;
        }
        const t = setTimeout(() => {
            if (kata !== (filter.q ?? '')) muat({ q: kata });
        }, 350);
        return () => clearTimeout(t);
    }, [kata]);

    const tanggal = {
        aju: { dari: filter.dari ?? '', sampai: filter.sampai ?? '' },
        proses: { dari: filter.proses_dari ?? '', sampai: filter.proses_sampai ?? '' },
    };
    const setTanggal = (baru) => muat({
        dari: baru.aju.dari,
        sampai: baru.aju.sampai,
        proses_dari: baru.proses.dari,
        proses_sampai: baru.proses.sampai,
    });

    const adaFilter = kata !== '' || !!filter.status || !!filter.jenis;
    const adaTanggal = !!(filter.dari || filter.sampai || filter.proses_dari || filter.proses_sampai);
    const reset = () => {
        setKata('');
        router.get(URL_MEJA, {}, { preserveState: true, replace: true });
    };

    const kosongKarenaFilter = adaFilter || adaTanggal;

    return (
        <>
            <Head title="Meja Kerja Surat - Praja Hub" />
            <EmployeeLayout aktif="surat" judul="Meja Kerja Surat">
                <RingkasanMeja hitung={hitung} />

                <section aria-label="Daftar pengajuan surat" className="rounded-2xl border border-line bg-white shadow-sm">
                    <FilterMeja
                        kata={kata}
                        setKata={setKata}
                        filter={filter}
                        opsiJenis={opsiJenis}
                        muat={muat}
                        tanggal={tanggal}
                        setTanggal={setTanggal}
                        prosesTersedia
                        adaFilter={adaFilter}
                        adaTanggal={adaTanggal}
                        reset={reset}
                    />

                    {pengajuan.length === 0 ? (
                        <EmptyState
                            ikon={kosongKarenaFilter ? SearchX : FileSearch}
                            judul={kosongKarenaFilter ? 'Pengajuan tidak ditemukan' : 'Belum ada pengajuan'}
                            deskripsi={kosongKarenaFilter ? 'Coba kata kunci lain atau ubah filter.' : 'Pengajuan surat dari warga akan muncul di sini.'}
                            aksi={kosongKarenaFilter && <button type="button" onClick={reset} className={tombolKecil}>Atur ulang filter</button>}
                        />
                    ) : (
                        <>
                            <TabelPengajuan pengajuan={pengajuan} />
                            <Pagination
                                halaman={paginasi.halaman}
                                jumlahHalaman={paginasi.jumlahHalaman}
                                total={paginasi.total}
                                ukuran={paginasi.ukuran}
                                onHalaman={(n) => muat({ page: n })}
                                satuan="pengajuan"
                            />
                        </>
                    )}
                </section>
            </EmployeeLayout>
        </>
    );
}
