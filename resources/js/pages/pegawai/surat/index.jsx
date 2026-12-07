import { useEffect, useRef, useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { FileSearch, SearchX } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import SearchInput from '../../../components/ui/searchinput';
import FilterSelect from '../../../components/ui/filterselect';
import Pagination from '../../../components/ui/pagination';
import EmptyState from '../../../components/ui/emptystate';
import SuratStatusBadge, { STATUS_SURAT } from '../../../features/dashboard-pegawai/shared/suratstatus';
import { tanggalIndo } from '../../../features/dashboard-pegawai/shared/format';

const URL_DAFTAR = '/dashboard/pegawai/manajemen-surat';
const TAB = [{ id: 'semua', label: 'Semua' }, ...Object.entries(STATUS_SURAT).map(([id, s]) => ({ id, label: s.label }))];

const tombolLihat =
    'inline-flex h-9 items-center gap-1.5 rounded-lg border border-edge bg-white px-3 text-[13px] font-semibold text-navy transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary';

// Manajemen Surat: daftar semua pengajuan. Cari, saring, dan halaman diproses di server
// (lihat ManajemenSuratController@index), jadi tetap cepat walau datanya banyak.
export default function DaftarSurat({ pengajuan, paginasi, filter, opsiJenis, hitung }) {
    const [kata, setKata] = useState(filter.q ?? '');
    const status = filter.status ?? 'semua';
    const jenis = filter.jenis ?? 'semua';

    const muat = (ubah) => {
        const params = { q: kata, status: filter.status, jenis: filter.jenis, ...ubah };
        Object.keys(params).forEach((k) => {
            if (params[k] == null || params[k] === '' || params[k] === 'semua') delete params[k];
        });
        router.get(URL_DAFTAR, params, { preserveState: true, preserveScroll: true, replace: true });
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

    const jumlah = (id) => (id === 'semua' ? Object.values(hitung).reduce((a, b) => a + Number(b), 0) : Number(hitung[id] ?? 0));
    const adaFilter = kata !== '' || status !== 'semua' || jenis !== 'semua';
    const reset = () => {
        setKata('');
        router.get(URL_DAFTAR, {}, { preserveState: true, replace: true });
    };

    return (
        <>
            <Head title="Manajemen Surat - Praja Hub" />
            <EmployeeLayout aktif="surat" judul="Manajemen Surat">
                <section aria-label="Daftar pengajuan surat" className="rounded-2xl border border-line bg-white shadow-sm">
                    <div className="space-y-4 p-5 sm:p-6">
                        <div className="-mx-1 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                            <div className="flex w-max gap-2" role="group" aria-label="Saring menurut status">
                                {TAB.map((t) => {
                                    const on = status === t.id;
                                    return (
                                        <button
                                            key={t.id}
                                            type="button"
                                            aria-pressed={on}
                                            onClick={() => muat({ status: t.id })}
                                            className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${
                                                on ? 'border-cta bg-cta text-white' : 'border-edge bg-white text-navy hover:border-primary'
                                            }`}
                                        >
                                            {t.label}
                                            <span className={`rounded-full px-1.5 text-[11px] ${on ? 'bg-white/20' : 'bg-surface text-muted'}`}>{jumlah(t.id)}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <SearchInput value={kata} onChange={setKata} label="Cari pengajuan" placeholder="Cari nomor, nama, atau NIK pemohon" className="flex-1" />
                            <FilterSelect
                                label="Saring jenis surat"
                                value={jenis}
                                onChange={(v) => muat({ jenis: v })}
                                options={[{ value: 'semua', label: 'Semua jenis surat' }, ...opsiJenis]}
                                className="sm:w-64"
                            />
                        </div>
                    </div>

                    {pengajuan.length === 0 ? (
                        <EmptyState
                            ikon={adaFilter ? SearchX : FileSearch}
                            judul={adaFilter ? 'Pengajuan tidak ditemukan' : 'Belum ada pengajuan'}
                            deskripsi={adaFilter ? 'Coba kata kunci lain atau ubah filter.' : 'Pengajuan surat dari warga akan muncul di sini.'}
                            aksi={adaFilter && <button type="button" onClick={reset} className={tombolLihat}>Atur ulang</button>}
                        />
                    ) : (
                        <>
                            <div className="hidden overflow-x-auto md:block">
                                <table className="w-full text-left text-sm">
                                    <caption className="sr-only">Daftar pengajuan surat</caption>
                                    <thead className="border-y border-line bg-surface text-xs uppercase tracking-[0.06em] text-muted">
                                        <tr>
                                            <th scope="col" className="px-6 py-3 font-semibold">Pemohon</th>
                                            <th scope="col" className="px-3 py-3 font-semibold">Jenis surat</th>
                                            <th scope="col" className="px-3 py-3 font-semibold">Tanggal</th>
                                            <th scope="col" className="px-3 py-3 font-semibold">Status</th>
                                            <th scope="col" className="px-6 py-3 text-right font-semibold">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-line">
                                        {pengajuan.map((p) => (
                                            <tr key={p.id} className="hover:bg-surface/60">
                                                <td className="px-6 py-3.5">
                                                    <p className="font-semibold text-navy">{p.pemohon}</p>
                                                    <p className="font-mono text-xs text-muted">{p.nomor}</p>
                                                </td>
                                                <td className="px-3 py-3.5 text-body">{p.jenis}</td>
                                                <td className="whitespace-nowrap px-3 py-3.5 text-body">{tanggalIndo(p.tanggal)}</td>
                                                <td className="px-3 py-3.5"><SuratStatusBadge status={p.status} /></td>
                                                <td className="px-6 py-3.5 text-right">
                                                    <Link href={`${URL_DAFTAR}/${p.id}`} className={tombolLihat}>
                                                        Buka<span className="sr-only"> pengajuan {p.nomor}</span>
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <ul className="divide-y divide-line border-t border-line md:hidden">
                                {pengajuan.map((p) => (
                                    <li key={p.id} className="space-y-2.5 px-5 py-4">
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="min-w-0">
                                                <p className="font-semibold text-navy">{p.pemohon}</p>
                                                <p className="font-mono text-xs text-muted">{p.nomor}</p>
                                            </div>
                                            <SuratStatusBadge status={p.status} />
                                        </div>
                                        <p className="text-[13px] text-body">{p.jenis}</p>
                                        <div className="flex items-center justify-between gap-3">
                                            <p className="text-xs text-muted">{tanggalIndo(p.tanggal)}</p>
                                            <Link href={`${URL_DAFTAR}/${p.id}`} className={tombolLihat}>
                                                Buka<span className="sr-only"> pengajuan {p.nomor}</span>
                                            </Link>
                                        </div>
                                    </li>
                                ))}
                            </ul>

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
