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

const KOSONG = { dari: '', sampai: '' };
// Tanggal ISO (YYYY-MM-DD) berada di dalam rentang? Rentang kosong = lolos semua.
const dalam = (iso, { dari, sampai }) => (!dari && !sampai) || (!!iso && (!dari || iso >= dari) && (!sampai || iso <= sampai));

// Meja Kerja Surat: pusat pemantauan dan pemrosesan pengajuan surat dari warga.
// Kata kunci, jenis, status, dan halaman diproses di server (ManajemenSuratController@index).
// Rentang tanggal disaring di browser terhadap pengajuan pada halaman yang tampil.
export default function MejaKerjaSurat({ pengajuan, paginasi, filter, opsiJenis, hitung }) {
    const [kata, setKata] = useState(filter.q ?? '');
    const [tanggal, setTanggal] = useState({ aju: KOSONG, proses: KOSONG });

    const muat = (ubah) => {
        const params = { q: kata, status: filter.status, jenis: filter.jenis, ...ubah };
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

    // Tanggal pemrosesan baru bisa dipakai bila server mengirim `diproses` pada tiap pengajuan.
    const prosesTersedia = pengajuan.length > 0 && pengajuan.every((p) => 'diproses' in p);
    const tampil = pengajuan.filter((p) => dalam(p.tanggal, tanggal.aju) && dalam((p.diproses ?? '').slice(0, 10), tanggal.proses));

    const adaFilter = kata !== '' || !!filter.status || !!filter.jenis;
    const adaTanggal = [tanggal.aju, tanggal.proses].some((r) => r.dari || r.sampai);
    const reset = () => {
        setKata('');
        setTanggal({ aju: KOSONG, proses: KOSONG });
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
                        prosesTersedia={prosesTersedia}
                        adaFilter={adaFilter}
                        adaTanggal={adaTanggal}
                        reset={reset}
                    />

                    {tampil.length === 0 ? (
                        <EmptyState
                            ikon={kosongKarenaFilter ? SearchX : FileSearch}
                            judul={kosongKarenaFilter ? 'Pengajuan tidak ditemukan' : 'Belum ada pengajuan'}
                            deskripsi={kosongKarenaFilter ? 'Coba kata kunci lain atau ubah filter.' : 'Pengajuan surat dari warga akan muncul di sini.'}
                            aksi={kosongKarenaFilter && <button type="button" onClick={reset} className={tombolKecil}>Atur ulang filter</button>}
                        />
                    ) : (
                        <>
                            <TabelPengajuan pengajuan={tampil} />
                            <Pagination
                                halaman={paginasi.halaman}
                                jumlahHalaman={paginasi.jumlahHalaman}
                                total={paginasi.total}
                                ukuran={paginasi.ukuran}
                                onHalaman={(n) => muat({ page: n })}
                            />
                        </>
                    )}
                </section>
            </EmployeeLayout>
        </>
    );
}
