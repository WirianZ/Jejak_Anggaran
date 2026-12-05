import { useMemo, useState } from 'react';
import { Eye, SearchX } from 'lucide-react';
import SearchInput from '../../../components/ui/searchinput';
import FilterSelect from '../../../components/ui/filterselect';
import Pagination from '../../../components/ui/pagination';
import EmptyState from '../../../components/ui/emptystate';
import SuratStatusBadge, { STATUS_SURAT } from '../shared/suratstatus';
import { tanggalIndo } from '../shared/format';
import RequestDetail from './requestdetail';

const UKURAN = 5;
const OPSI_STATUS = [{ value: 'semua', label: 'Semua status' }, ...Object.entries(STATUS_SURAT).map(([value, s]) => ({ value, label: s.label }))];

const tombolDetail =
    'inline-flex h-9 items-center gap-1.5 rounded-lg border border-edge bg-white px-3 text-[13px] font-semibold text-navy transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary';

// Pengajuan surat terbaru: cari, saring status, halaman, dan detail.
// Filter status dikendalikan induk (statusFilter) agar pintasan bisa menyetelnya.
export default function RecentRequests({ pengajuan, contoh, statusFilter, onStatusFilter, judulRef }) {
    const [cari, setCari] = useState('');
    const [halaman, setHalaman] = useState(1);
    const [terpilih, setTerpilih] = useState(null);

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
        <section aria-labelledby="judul-pengajuan" className="rounded-2xl border border-line bg-white shadow-sm">
            <div className="space-y-4 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 id="judul-pengajuan" ref={judulRef} tabIndex={-1} className="text-lg font-bold text-navy focus:outline-none">
                        Pengajuan Surat Terbaru
                    </h2>
                    {contoh && <span className="rounded-full bg-surface px-2.5 py-1 text-[11px] font-semibold text-muted ring-1 ring-line">Data contoh</span>}
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                    <SearchInput value={cari} onChange={ubahCari} label="Cari pengajuan" placeholder="Cari nama, jenis surat, atau nomor" className="flex-1" />
                    <FilterSelect label="Saring status" value={statusFilter} onChange={ubahStatus} options={OPSI_STATUS} className="sm:w-56" />
                </div>
            </div>

            {tampil.length === 0 ? (
                <EmptyState
                    ikon={SearchX}
                    judul="Pengajuan tidak ditemukan"
                    deskripsi="Coba kata kunci lain atau ubah filter status."
                    aksi={<button type="button" onClick={reset} className={tombolDetail}>Atur ulang</button>}
                />
            ) : (
                <>
                    {/* Layar lebar: tabel */}
                    <div className="hidden overflow-x-auto md:block">
                        <table className="w-full text-left text-sm">
                            <caption className="sr-only">Pengajuan surat terbaru</caption>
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
                                {tampil.map((p) => (
                                    <tr key={p.nomor} className="hover:bg-surface/60">
                                        <td className="px-6 py-3.5">
                                            <p className="font-semibold text-navy">{p.pemohon}</p>
                                            <p className="font-mono text-xs text-muted">{p.nomor}</p>
                                        </td>
                                        <td className="px-3 py-3.5 text-body">{p.jenis}</td>
                                        <td className="whitespace-nowrap px-3 py-3.5 text-body">{tanggalIndo(p.tanggal)}</td>
                                        <td className="px-3 py-3.5"><SuratStatusBadge status={p.status} /></td>
                                        <td className="px-6 py-3.5 text-right">
                                            <button type="button" onClick={() => setTerpilih(p)} className={tombolDetail}>
                                                <Eye className="h-4 w-4" aria-hidden="true" />
                                                Detail<span className="sr-only"> pengajuan {p.nomor}</span>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Layar kecil: kartu */}
                    <ul className="divide-y divide-line border-t border-line md:hidden">
                        {tampil.map((p) => (
                            <li key={p.nomor} className="space-y-2.5 px-5 py-4">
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
                                    <button type="button" onClick={() => setTerpilih(p)} className={tombolDetail}>
                                        <Eye className="h-4 w-4" aria-hidden="true" />
                                        Detail<span className="sr-only"> pengajuan {p.nomor}</span>
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <Pagination halaman={aktif} jumlahHalaman={jumlahHalaman} total={hasil.length} ukuran={UKURAN} onHalaman={setHalaman} />
                </>
            )}

            <RequestDetail pengajuan={terpilih} onTutup={() => setTerpilih(null)} />
        </section>
    );
}