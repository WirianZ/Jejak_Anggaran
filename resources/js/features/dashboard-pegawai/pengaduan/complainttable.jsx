import { useMemo, useState } from 'react';
import { Eye, RotateCcw, SearchX } from 'lucide-react';
import SearchInput from '../../../components/ui/searchinput';
import FilterSelect from '../../../components/ui/filterselect';
import DatePicker from '../../../components/ui/datepicker';
import Pagination from '../../../components/ui/pagination';
import EmptyState from '../../../components/ui/emptystate';
import { aksiLihat } from '../../../components/ui/aksi';
import StatusBadge, { KATEGORI_PENGADUAN, STATUS_PENGADUAN, URUTAN_STATUS } from '../shared/pengaduanstatus';
import { tanggalIndo } from '../shared/pengaduanformat';

const UKURAN = 6;
const OPSI_KATEGORI = [{ value: 'semua', label: 'Semua kategori' }, ...KATEGORI_PENGADUAN.map((k) => ({ value: k, label: k }))];
const tombolReset =
    'inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30';

function Pelapor({ p }) {
    return p.pelapor.anonim ? <span className="italic text-slate-400">Anonim</span> : <span className="font-semibold text-slate-900">{p.pelapor.nama}</span>;
}

// Tabel daftar pengaduan: tab status berhitung, cari, filter kategori dan tanggal, halaman.
// `daftar` sudah dipisah aktif/arsip oleh induk. Di bawah lebar xl tampil sebagai kartu.
export default function ComplaintTable({ daftar, mode, onBuka }) {
    const [tab, setTab] = useState('semua');
    const [cari, setCari] = useState('');
    const [kategori, setKategori] = useState('semua');
    const [dari, setDari] = useState('');
    const [sampai, setSampai] = useState('');
    const [halaman, setHalaman] = useState(1);

    const hitung = useMemo(() => {
        const h = { semua: daftar.length };
        URUTAN_STATUS.forEach((s) => (h[s] = daftar.filter((p) => p.status === s).length));
        return h;
    }, [daftar]);

    const hasil = useMemo(() => {
        const q = cari.trim().toLowerCase();
        return daftar
            .filter((p) => tab === 'semua' || p.status === tab)
            .filter((p) => kategori === 'semua' || p.kategori === kategori)
            .filter((p) => !dari || p.tanggal >= dari)
            .filter((p) => !sampai || p.tanggal <= sampai)
            .filter((p) => !q || [p.kode, p.subjek, p.pelapor.anonim ? 'anonim' : p.pelapor.nama].some((t) => t.toLowerCase().includes(q)))
            .sort((a, b) => b.tanggal.localeCompare(a.tanggal) || b.kode.localeCompare(a.kode));
    }, [daftar, tab, kategori, dari, sampai, cari]);

    const jumlahHalaman = Math.max(1, Math.ceil(hasil.length / UKURAN));
    const aktif = Math.min(halaman, jumlahHalaman);
    const tampil = hasil.slice((aktif - 1) * UKURAN, aktif * UKURAN);
    const adaFilter = cari || kategori !== 'semua' || dari || sampai || tab !== 'semua';

    const ubah = (setter) => (v) => { setter(v); setHalaman(1); };
    const reset = () => { setCari(''); setKategori('semua'); setDari(''); setSampai(''); setTab('semua'); setHalaman(1); };

    const tabs = [{ id: 'semua', label: 'Semua' }, ...URUTAN_STATUS.map((s) => ({ id: s, label: STATUS_PENGADUAN[s].label }))];

    return (
        <section aria-label={mode === 'arsip' ? 'Daftar arsip pengaduan' : 'Daftar pengaduan aktif'} className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="space-y-4 p-4 sm:p-5">
                <div className="-mx-4 overflow-x-auto border-b border-slate-100 px-4 pb-3.5 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    <div role="tablist" aria-label="Saring menurut status" className="flex w-max gap-1.5 sm:w-auto sm:flex-wrap">
                        {tabs.map((t) => {
                            const on = tab === t.id;
                            return (
                                <button
                                    key={t.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={on}
                                    onClick={() => ubah(setTab)(t.id)}
                                    className={`inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 text-xs font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30 ${
                                        on
                                            ? 'border-blue-600 bg-blue-600 text-white shadow-xs shadow-blue-600/20'
                                            : 'border-slate-200 bg-slate-50/70 text-slate-600 hover:border-blue-200 hover:bg-blue-50/60 hover:text-blue-700'
                                    }`}
                                >
                                    <span>{t.label}</span>
                                    <span
                                        className={`grid h-[18px] min-w-[18px] place-items-center rounded-full px-1 text-[10px] font-bold leading-none tabular-nums ${
                                            on ? 'bg-white/20 text-white' : 'border border-slate-200/80 bg-white text-slate-500'
                                        }`}
                                    >
                                        {hitung[t.id]}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="space-y-2.5 sm:space-y-3">
                    <div className="grid grid-cols-1 gap-2.5 sm:gap-3 md:grid-cols-12">
                        <SearchInput value={cari} onChange={ubah(setCari)} label="Cari pengaduan" placeholder="Cari kode, nama pelapor, atau subjek" className="md:col-span-7 xl:col-span-8" />
                        <FilterSelect label="Saring kategori" value={kategori} onChange={ubah(setKategori)} options={OPSI_KATEGORI} className="md:col-span-5 xl:col-span-4" />
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:gap-3 sm:grid-cols-[1fr_1fr_auto]">
                        <DatePicker value={dari} max={sampai || undefined} onChange={ubah(setDari)} label="Dari tanggal laporan" placeholder="Dari tanggal" />
                        <DatePicker value={sampai} min={dari || undefined} onChange={ubah(setSampai)} label="Sampai tanggal laporan" placeholder="Sampai tanggal" align="right" />
                        <button
                            type="button"
                            onClick={reset}
                            disabled={!adaFilter}
                            className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30 disabled:cursor-not-allowed disabled:opacity-50 sm:h-10 sm:w-auto"
                        >
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                            Reset
                        </button>
                    </div>
                </div>
            </div>

            {tampil.length === 0 ? (
                <EmptyState
                    ikon={SearchX}
                    judul={daftar.length === 0 ? (mode === 'arsip' ? 'Arsip masih kosong' : 'Belum ada pengaduan aktif') : 'Pengaduan tidak ditemukan'}
                    deskripsi={daftar.length === 0 ? (mode === 'arsip' ? 'Laporan Selesai atau Ditolak yang diarsipkan akan muncul di sini.' : 'Laporan baru dari warga akan tampil di sini.') : 'Coba kata kunci lain atau ubah filter.'}
                    aksi={adaFilter && <button type="button" onClick={reset} className={tombolReset}>Atur ulang filter</button>}
                />
            ) : (
                <>
                    <div className="hidden overflow-x-auto xl:block">
                        <table className="w-full text-left text-xs">
                            <caption className="sr-only">Daftar pengaduan</caption>
                            <thead className="border-y border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                                <tr>
                                    <th scope="col" className="px-4 py-2.5 font-semibold">Kode</th>
                                    <th scope="col" className="px-2.5 py-2.5 font-semibold">Pelapor</th>
                                    <th scope="col" className="px-2.5 py-2.5 font-semibold">Kategori</th>
                                    <th scope="col" className="px-2.5 py-2.5 font-semibold">Tanggal</th>
                                    <th scope="col" className="px-2.5 py-2.5 font-semibold">Subjek aduan</th>
                                    <th scope="col" className="px-2.5 py-2.5 font-semibold">Status</th>
                                    <th scope="col" className="px-4 py-2.5 text-right font-semibold">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {tampil.map((p) => (
                                    <tr key={p.kode} className="transition-colors hover:bg-slate-50/80">
                                        <td className="whitespace-nowrap px-4 py-2.5 font-mono text-[11px] font-semibold text-blue-600">{p.kode}</td>
                                        <td className="px-2.5 py-2.5"><Pelapor p={p} /></td>
                                        <td className="px-2.5 py-2.5 text-slate-600">{p.kategori}</td>
                                        <td className="whitespace-nowrap px-2.5 py-2.5 text-slate-500 tabular-nums">{tanggalIndo(p.tanggal)}</td>
                                        <td className="max-w-[220px] px-2.5 py-2.5 text-slate-600"><span className="line-clamp-2">{p.subjek}</span></td>
                                        <td className="px-2.5 py-2.5"><StatusBadge status={p.status} /></td>
                                        <td className="px-4 py-2.5 text-right">
                                            <button type="button" onClick={() => onBuka(p.kode)} aria-label={`Buka pengaduan ${p.kode}`} title="Lihat detail" className={aksiLihat}>
                                                <Eye className="h-4 w-4" aria-hidden="true" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <ul className="divide-y divide-slate-100 border-t border-slate-200 xl:hidden">
                        {tampil.map((p) => (
                            <li key={p.kode} className="space-y-2 p-3.5">
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                    <div className="min-w-0 flex-1">
                                        <p className="font-mono text-[11px] font-semibold text-blue-600">{p.kode}</p>
                                        <p className="mt-0.5 text-[13px]"><Pelapor p={p} /></p>
                                    </div>
                                    <StatusBadge status={p.status} />
                                </div>
                                <p className="text-xs font-medium leading-snug text-slate-800">{p.subjek}</p>
                                <div className="flex items-center justify-between gap-3">
                                    <p className="text-[11px] text-slate-500">{p.kategori} · {tanggalIndo(p.tanggal)}</p>
                                    <button type="button" onClick={() => onBuka(p.kode)} aria-label={`Buka pengaduan ${p.kode}`} title="Lihat detail" className={aksiLihat}>
                                        <Eye className="h-4 w-4" aria-hidden="true" />
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <Pagination halaman={aktif} jumlahHalaman={jumlahHalaman} total={hasil.length} ukuran={UKURAN} onHalaman={setHalaman} satuan="laporan" />
                </>
            )}
        </section>
    );
}
