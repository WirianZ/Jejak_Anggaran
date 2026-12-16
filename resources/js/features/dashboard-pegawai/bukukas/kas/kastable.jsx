import { useEffect, useMemo, useState } from 'react';
import { ArrowUpDown, ChevronDown, ChevronUp, Eye, Pencil, SearchX, Trash2 } from 'lucide-react';
import Pagination from '../../../../components/ui/pagination';
import EmptyState from '../../../../components/ui/emptystate';
import { aksiEdit, aksiHapus, aksiLihat } from '../../../../components/ui/aksi';
import { cariSumber } from '../../shared/bukukashitung';
import { rupiah, tanggalIndo } from '../../shared/bukukasformat';

const UKURAN = 8;

export function JenisBadge({ jenis }) {
    const masuk = jenis === 'pemasukan';
    return (
        <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2 py-0.5 text-[10.5px] font-semibold ring-1 ${masuk ? 'bg-blue-50 text-blue-700 ring-blue-200/80' : 'bg-orange-50 text-orange-700 ring-orange-200/80'}`}>
            {masuk ? 'Pemasukan' : 'Pengeluaran'}
        </span>
    );
}

const NILAI_URUT = {
    tanggal: (t) => t.tanggal + t.id,
    id: (t) => t.id,
    nama: (t) => t.nama.toLowerCase(),
    masuk: (t) => (t.jenis === 'pemasukan' ? t.jumlah : 0),
    keluar: (t) => (t.jenis === 'pengeluaran' ? t.jumlah : 0),
};

function Aksi({ t, onDetail, onEdit, onHapus }) {
    return (
        <div className="flex items-center justify-end gap-1.5">
            <button type="button" onClick={() => onDetail(t.id)} className={aksiLihat} aria-label={`Detail transaksi ${t.id}`} title="Detail"><Eye className="h-4 w-4" aria-hidden="true" /></button>
            <button type="button" onClick={() => onEdit(t.id)} className={aksiEdit} aria-label={`Edit transaksi ${t.id}`} title="Edit"><Pencil className="h-4 w-4" aria-hidden="true" /></button>
            <button type="button" onClick={() => onHapus(t.id)} className={aksiHapus} aria-label={`Hapus transaksi ${t.id}`} title="Hapus"><Trash2 className="h-4 w-4" aria-hidden="true" /></button>
        </div>
    );
}

// Tabel Kas Desa: urut, halaman, dan aksi detail/edit/hapus. `daftar` sudah disaring induk.
// `kunciFilter` berubah => kembali ke halaman 1.
export default function KasTable({ daftar, kunciFilter, adaFilter, onReset, onDetail, onEdit, onHapus }) {
    const [urut, setUrut] = useState({ kunci: 'tanggal', arah: 'desc' });
    const [halaman, setHalaman] = useState(1);
    useEffect(() => setHalaman(1), [kunciFilter]);

    const terurut = useMemo(() => {
        const f = NILAI_URUT[urut.kunci];
        const k = urut.arah === 'asc' ? 1 : -1;
        return [...daftar].sort((a, b) => (f(a) > f(b) ? k : f(a) < f(b) ? -k : 0));
    }, [daftar, urut]);

    const jumlahHalaman = Math.max(1, Math.ceil(terurut.length / UKURAN));
    const aktif = Math.min(halaman, jumlahHalaman);
    const tampil = terurut.slice((aktif - 1) * UKURAN, aktif * UKURAN);
    const totalMasuk = daftar.filter((t) => t.jenis === 'pemasukan').reduce((a, t) => a + t.jumlah, 0);
    const totalKeluar = daftar.filter((t) => t.jenis === 'pengeluaran').reduce((a, t) => a + t.jumlah, 0);

    const ganti = (kunci) => setUrut((u) => (u.kunci === kunci ? { kunci, arah: u.arah === 'asc' ? 'desc' : 'asc' } : { kunci, arah: kunci === 'nama' || kunci === 'id' ? 'asc' : 'desc' }));

    const Kepala = ({ kunci, children, kanan }) => {
        const on = urut.kunci === kunci;
        const Ikon = !on ? ArrowUpDown : urut.arah === 'asc' ? ChevronUp : ChevronDown;
        return (
            <th scope="col" aria-sort={on ? (urut.arah === 'asc' ? 'ascending' : 'descending') : 'none'} className={`px-2 py-2.5 font-semibold ${kanan ? 'text-right' : ''}`}>
                <button type="button" onClick={() => ganti(kunci)} className={`inline-flex items-center gap-1 rounded uppercase tracking-wider focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30 ${on ? 'text-slate-900' : ''}`}>
                    {children}<Ikon className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
            </th>
        );
    };

    if (tampil.length === 0) {
        return (
            <EmptyState
                ikon={SearchX}
                judul={adaFilter ? 'Transaksi tidak ditemukan' : 'Belum ada transaksi'}
                deskripsi={adaFilter ? 'Coba kata kunci lain atau ubah filter.' : 'Klik "Tambah Transaksi" untuk mencatat transaksi pertama.'}
                aksi={adaFilter && <button type="button" onClick={onReset} className="inline-flex h-9 items-center rounded-lg border border-edge bg-white px-3.5 text-[13px] font-semibold text-navy hover:border-primary">Reset filter</button>}
            />
        );
    }

    return (
        <>
            <div className="hidden overflow-x-auto lg:block">
                <table className="w-full text-left text-xs">
                    <caption className="sr-only">Daftar transaksi kas desa</caption>
                    <thead className="border-y border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                        <tr>
                            <th scope="col" className="px-3 py-2.5 font-semibold">No</th>
                            <Kepala kunci="tanggal">Tanggal</Kepala>
                            <Kepala kunci="id">ID</Kepala>
                            <Kepala kunci="nama">Keterangan</Kepala>
                            <th scope="col" className="px-2 py-2.5 font-semibold">Kategori</th>
                            <th scope="col" className="px-2 py-2.5 font-semibold">Sumber Dana</th>
                            <Kepala kunci="masuk" kanan>Pemasukan</Kepala>
                            <Kepala kunci="keluar" kanan>Pengeluaran</Kepala>
                            <th scope="col" className="px-3 py-2.5 text-right font-semibold">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {tampil.map((t, i) => (
                            <tr key={t.id} className="transition-colors hover:bg-slate-50/80">
                                <td className="px-3 py-2.5 text-slate-400 tabular-nums">{(aktif - 1) * UKURAN + i + 1}</td>
                                <td className="whitespace-nowrap px-2 py-2.5 text-slate-500 tabular-nums">{tanggalIndo(t.tanggal)}</td>
                                <td className="whitespace-nowrap px-2 py-2.5 font-mono text-[11px] font-semibold text-blue-600">{t.id}</td>
                                <td className="max-w-[180px] px-2 py-2.5">
                                    <span className="block truncate font-semibold text-slate-900" title={t.nama}>{t.nama}</span>
                                    <span className="mt-1 inline-block"><JenisBadge jenis={t.jenis} /></span>
                                </td>
                                <td className="px-2 py-2.5 text-slate-600">{t.kategori}</td>
                                <td className="px-2 py-2.5 text-slate-600">{cariSumber(t.sumber)?.nama ?? '-'}</td>
                                <td className="whitespace-nowrap px-2 py-2.5 text-right font-semibold text-blue-700 tabular-nums">{t.jenis === 'pemasukan' ? rupiah(t.jumlah) : <span className="text-slate-300">–</span>}</td>
                                <td className="whitespace-nowrap px-2 py-2.5 text-right font-semibold text-orange-700 tabular-nums">{t.jenis === 'pengeluaran' ? rupiah(t.jumlah) : <span className="text-slate-300">–</span>}</td>
                                <td className="px-3 py-2.5"><Aksi t={t} onDetail={onDetail} onEdit={onEdit} onHapus={onHapus} /></td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot className="border-t border-slate-200 bg-slate-50 text-xs font-bold text-slate-900">
                        <tr>
                            <td colSpan={6} className="px-3 py-2.5 text-right text-[11px] uppercase tracking-wider text-slate-500">Total hasil saringan ({daftar.length} transaksi)</td>
                            <td className="whitespace-nowrap px-2 py-2.5 text-right text-blue-700 tabular-nums">{rupiah(totalMasuk)}</td>
                            <td className="whitespace-nowrap px-2 py-2.5 text-right text-orange-700 tabular-nums">{rupiah(totalKeluar)}</td>
                            <td />
                        </tr>
                    </tfoot>
                </table>
            </div>

            <ul className="divide-y divide-slate-100 border-t border-slate-200 lg:hidden">
                {tampil.map((t) => (
                    <li key={t.id} className="space-y-2 p-3.5">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                                <p className="font-mono text-[11px] font-semibold text-blue-600">{t.id}</p>
                                <p className="mt-0.5 text-[13px] font-semibold leading-snug text-slate-900">{t.nama}</p>
                            </div>
                            <JenisBadge jenis={t.jenis} />
                        </div>
                        <p className="text-[11px] text-slate-500">{tanggalIndo(t.tanggal)} · {t.kategori} · {cariSumber(t.sumber)?.nama}</p>
                        <div className="flex items-center justify-between gap-3">
                            <p className={`text-sm font-bold tabular-nums ${t.jenis === 'pemasukan' ? 'text-blue-700' : 'text-orange-700'}`}>{t.jenis === 'pemasukan' ? '+ ' : '− '}{rupiah(t.jumlah)}</p>
                            <Aksi t={t} onDetail={onDetail} onEdit={onEdit} onHapus={onHapus} />
                        </div>
                    </li>
                ))}
            </ul>
            <Pagination halaman={aktif} jumlahHalaman={jumlahHalaman} total={terurut.length} ukuran={UKURAN} onHalaman={setHalaman} satuan="transaksi" />
        </>
    );
}
