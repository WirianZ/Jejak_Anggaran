import { useMemo, useState } from 'react';
import { Link } from '@inertiajs/react';
import { Eye, SearchX } from 'lucide-react';
import SearchInput from '../../../components/ui/searchinput';
import FilterSelect from '../../../components/ui/filterselect';
import Pagination from '../../../components/ui/pagination';
import EmptyState from '../../../components/ui/emptystate';
import { aksiLihat } from '../../../components/ui/aksi';
import SuratStatusBadge, { STATUS_SURAT } from '../shared/suratstatus';
import { tanggalIndo } from '../shared/format';

const UKURAN = 5;
const OPSI_STATUS = [{ value: 'semua', label: 'Semua status' }, ...Object.entries(STATUS_SURAT).map(([value, s]) => ({ value, label: s.label }))];

const tombolReset =
    'inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30';

// Pengajuan surat terbaru: cari, saring status, halaman, dan detail.
// Filter status dikendalikan induk (statusFilter) agar pintasan bisa menyetelnya.
export default function RecentRequests({ pengajuan, contoh, statusFilter, onStatusFilter, judulRef }) {
    const [cari, setCari] = useState('');
    const [halaman, setHalaman] = useState(1);

    const hasil = useMemo(() => {
        const q = cari.trim().toLowerCase();
        return pengajuan
            .filter((p) => statusFilter === 'semua' || p.status === statusFilter)
            .filter((p) => !q || [p.pemohon, p.jenis, p.nomor].some((t) => t.toLowerCase().includes(q)))
            .sort((a, b) => b.tanggal.localeCompare(a.tanggal) || b.nomor.localeCompare(a.nomor));
    }, [pengajuan, cari, statusFilter]);

    const jumlahHalaman = Math.max(1, Math.ceil(hasil.length / UKURAN));
    const aktif = Math.min(halaman, jumlahHalaman);
    const tampil = hasil.slice((aktif - 1) * UKURAN, aktif * UKURAN);

    const ubahCari = (v) => { setCari(v); setHalaman(1); };
    const ubahStatus = (v) => { onStatusFilter(v); setHalaman(1); };
    const reset = () => { setCari(''); onStatusFilter('semua'); setHalaman(1); };

    return (
        <section aria-labelledby="judul-pengajuan" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="space-y-3.5 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div>
                        <h2 id="judul-pengajuan" ref={judulRef} tabIndex={-1} className="text-[15px] font-bold tracking-tight text-slate-900 focus:outline-none">
                            Pengajuan Surat Terbaru
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-500">Daftar permohonan surat masuk terbaru dari warga.</p>
                    </div>
                    <Link href="/dashboard/pegawai/manajemen-surat" className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40">Lihat semua pengajuan</Link>
                </div>
                <div className="flex flex-col gap-2.5 sm:flex-row sm:gap-3">
                    <SearchInput value={cari} onChange={ubahCari} label="Cari pengajuan" placeholder="Cari nama, jenis surat, atau nomor" className="flex-1" />
                    <FilterSelect label="Saring status" value={statusFilter} onChange={ubahStatus} options={OPSI_STATUS} className="sm:w-56" />
                </div>
            </div>

            {tampil.length === 0 ? (
                <EmptyState
                    ikon={SearchX}
                    judul="Pengajuan tidak ditemukan"
                    deskripsi="Coba kata kunci lain atau ubah filter status."
                    aksi={<button type="button" onClick={reset} className={tombolReset}>Atur ulang</button>}
                />
            ) : (
                <>
                    {/* Layar lebar: tabel */}
                    <div className="hidden overflow-x-auto md:block">
                        <table className="w-full text-left text-xs">
                            <caption className="sr-only">Pengajuan surat terbaru</caption>
                            <thead className="border-y border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                                <tr>
                                    <th scope="col" className="px-4 py-2.5 font-semibold sm:px-5">Pemohon</th>
                                    <th scope="col" className="px-3 py-2.5 font-semibold">Jenis surat</th>
                                    <th scope="col" className="px-3 py-2.5 font-semibold">Tanggal</th>
                                    <th scope="col" className="px-3 py-2.5 font-semibold">Status</th>
                                    <th scope="col" className="px-4 py-2.5 text-right font-semibold sm:px-5">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {tampil.map((p) => (
                                    <tr key={p.id} className="transition-colors hover:bg-slate-50/80">
                                        <td className="px-4 py-2.5 sm:px-5">
                                            <p className="font-semibold text-slate-900">{p.pemohon}</p>
                                            <p className="font-mono text-[11px] text-slate-500">{p.nomor}</p>
                                        </td>
                                        <td className="px-3 py-2.5 text-slate-600">{p.jenis}</td>
                                        <td className="whitespace-nowrap px-3 py-2.5 text-slate-500 tabular-nums">{tanggalIndo(p.tanggal)}</td>
                                        <td className="px-3 py-2.5"><SuratStatusBadge status={p.status} /></td>
                                        <td className="px-4 py-2.5 text-right sm:px-5">
                                            <Link
                                                href={`/dashboard/pegawai/manajemen-surat/${p.id}`}
                                                aria-label={`Detail pengajuan ${p.nomor}`}
                                                title="Lihat detail"
                                                className={aksiLihat}
                                            >
                                                <Eye className="h-4 w-4" aria-hidden="true" />
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Layar kecil: kartu */}
                    <ul className="divide-y divide-slate-100 border-t border-slate-200 md:hidden">
                        {tampil.map((p) => (
                            <li key={p.id} className="space-y-2 p-3.5">
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-[13px] font-semibold text-slate-900">{p.pemohon}</p>
                                        <p className="font-mono text-[11px] text-slate-500">{p.nomor}</p>
                                    </div>
                                    <SuratStatusBadge status={p.status} />
                                </div>
                                <div className="flex items-center justify-between gap-3">
                                    <div className="min-w-0">
                                        <p className="truncate text-xs text-slate-600">{p.jenis}</p>
                                        <p className="mt-0.5 text-[11px] text-slate-400 tabular-nums">{tanggalIndo(p.tanggal)}</p>
                                    </div>
                                    <Link
                                        href={`/dashboard/pegawai/manajemen-surat/${p.id}`}
                                        aria-label={`Detail pengajuan ${p.nomor}`}
                                        title="Lihat detail"
                                        className={aksiLihat}
                                    >
                                        <Eye className="h-4 w-4" aria-hidden="true" />
                                    </Link>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <Pagination halaman={aktif} jumlahHalaman={jumlahHalaman} total={hasil.length} ukuran={UKURAN} onHalaman={setHalaman} tengah satuan="pengajuan" />
                </>
            )}

        </section>
    );
}