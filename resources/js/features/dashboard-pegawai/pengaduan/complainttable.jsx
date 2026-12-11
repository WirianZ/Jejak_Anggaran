import { useMemo, useState } from 'react';
import { Eye, SearchX } from 'lucide-react';
import SearchInput from '../../../components/ui/searchinput';
import FilterSelect from '../../../components/ui/filterselect';
import Pagination from '../../../components/ui/pagination';
import EmptyState from '../../../components/ui/emptystate';
import StatusBadge, { KATEGORI_PENGADUAN, STATUS_PENGADUAN, URUTAN_STATUS } from '../shared/pengaduanstatus';
import { tanggalIndo } from '../shared/pengaduanformat';
import { kelasInput } from './formkolom';

const UKURAN = 6;
const OPSI_KATEGORI = [{ value: 'semua', label: 'Semua kategori' }, ...KATEGORI_PENGADUAN.map((k) => ({ value: k, label: k }))];
const tombolBuka =
    'inline-flex h-9 items-center gap-1.5 rounded-lg border border-navy/80 bg-white px-3.5 text-[13px] font-semibold text-navy transition-colors hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary';

function Pelapor({ p }) {
    return p.pelapor.anonim ? <span className="italic text-muted">Anonim</span> : <span className="font-semibold text-navy">{p.pelapor.nama}</span>;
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
        <section aria-label={mode === 'arsip' ? 'Daftar arsip pengaduan' : 'Daftar pengaduan aktif'} className="rounded-2xl border border-line bg-white shadow-sm">
            <div className="space-y-4 p-5 sm:p-6">
                <div role="tablist" aria-label="Saring menurut status" className="flex flex-wrap gap-2">
                    {tabs.map((t) => {
                        const on = tab === t.id;
                        return (
                            <button
                                key={t.id}
                                type="button"
                                role="tab"
                                aria-selected={on}
                                onClick={() => ubah(setTab)(t.id)}
                                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${on ? 'border-cta bg-cta text-white' : 'border-navy/70 bg-white text-navy hover:bg-surface'}`}
                            >
                                {t.label}
                                <span className={`grid min-w-[20px] place-items-center rounded-full px-1.5 text-[11px] ${on ? 'bg-white/25' : 'bg-surface text-body'}`}>{hitung[t.id]}</span>
                            </button>
                        );
                    })}
                </div>

                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-[1fr_210px_150px_150px]">
                    <SearchInput value={cari} onChange={ubah(setCari)} label="Cari pengaduan" placeholder="Cari kode, nama pelapor, atau subjek" className="md:col-span-2 xl:col-span-1" />
                    <FilterSelect label="Saring kategori" value={kategori} onChange={ubah(setKategori)} options={OPSI_KATEGORI} />
                    <label className="block">
                        <span className="sr-only">Dari tanggal laporan</span>
                        <input type="date" value={dari} max={sampai || undefined} onChange={(e) => ubah(setDari)(e.target.value)} aria-label="Dari tanggal laporan" className={`${kelasInput(false)} h-10 !py-0`} />
                    </label>
                    <label className="block">
                        <span className="sr-only">Sampai tanggal laporan</span>
                        <input type="date" value={sampai} min={dari || undefined} onChange={(e) => ubah(setSampai)(e.target.value)} aria-label="Sampai tanggal laporan" className={`${kelasInput(false)} h-10 !py-0`} />
                    </label>
                </div>
            </div>

            {tampil.length === 0 ? (
                <EmptyState
                    ikon={SearchX}
                    judul={daftar.length === 0 ? (mode === 'arsip' ? 'Arsip masih kosong' : 'Belum ada pengaduan aktif') : 'Pengaduan tidak ditemukan'}
                    deskripsi={daftar.length === 0 ? (mode === 'arsip' ? 'Laporan Selesai atau Ditolak yang diarsipkan akan muncul di sini.' : 'Laporan baru dari warga akan tampil di sini.') : 'Coba kata kunci lain atau ubah filter.'}
                    aksi={adaFilter && <button type="button" onClick={reset} className={tombolBuka}>Atur ulang filter</button>}
                />
            ) : (
                <>
                    <div className="hidden overflow-x-auto xl:block">
                        <table className="w-full text-left text-[13px]">
                            <caption className="sr-only">Daftar pengaduan</caption>
                            <thead className="border-y border-line bg-surface text-xs uppercase tracking-[0.06em] text-muted">
                                <tr>
                                    <th scope="col" className="px-6 py-3 font-semibold">Kode</th>
                                    <th scope="col" className="px-3 py-3 font-semibold">Pelapor</th>
                                    <th scope="col" className="px-3 py-3 font-semibold">Kategori</th>
                                    <th scope="col" className="px-3 py-3 font-semibold">Tanggal</th>
                                    <th scope="col" className="px-3 py-3 font-semibold">Subjek aduan</th>
                                    <th scope="col" className="px-3 py-3 font-semibold">Status</th>
                                    <th scope="col" className="px-6 py-3 text-right font-semibold">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-line">
                                {tampil.map((p) => (
                                    <tr key={p.kode} className="hover:bg-surface/60">
                                        <td className="whitespace-nowrap px-6 py-3.5 font-mono text-xs font-semibold text-cta">{p.kode}</td>
                                        <td className="px-3 py-3.5"><Pelapor p={p} /></td>
                                        <td className="px-3 py-3.5 text-body">{p.kategori}</td>
                                        <td className="whitespace-nowrap px-3 py-3.5 text-body">{tanggalIndo(p.tanggal)}</td>
                                        <td className="max-w-[240px] px-3 py-3.5 text-body"><span className="line-clamp-2">{p.subjek}</span></td>
                                        <td className="px-3 py-3.5"><StatusBadge status={p.status} /></td>
                                        <td className="px-6 py-3.5 text-right">
                                            <button type="button" onClick={() => onBuka(p.kode)} className={tombolBuka}>Buka<span className="sr-only"> pengaduan {p.kode}</span></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <ul className="divide-y divide-line border-t border-line xl:hidden">
                        {tampil.map((p) => (
                            <li key={p.kode} className="space-y-2.5 px-5 py-4">
                                <div className="flex items-start justify-between gap-3">
                                    <div className="min-w-0">
                                        <p className="font-mono text-xs font-semibold text-cta">{p.kode}</p>
                                        <p className="mt-0.5 text-sm"><Pelapor p={p} /></p>
                                    </div>
                                    <StatusBadge status={p.status} />
                                </div>
                                <p className="text-[13px] font-medium leading-snug text-navy">{p.subjek}</p>
                                <p className="text-xs text-muted">{p.kategori} · {tanggalIndo(p.tanggal)}</p>
                                <button type="button" onClick={() => onBuka(p.kode)} className={tombolBuka}>
                                    <Eye className="h-4 w-4" aria-hidden="true" />Buka<span className="sr-only"> pengaduan {p.kode}</span>
                                </button>
                            </li>
                        ))}
                    </ul>

                    <Pagination halaman={aktif} jumlahHalaman={jumlahHalaman} total={hasil.length} ukuran={UKURAN} onHalaman={setHalaman} />
                </>
            )}
        </section>
    );
}
