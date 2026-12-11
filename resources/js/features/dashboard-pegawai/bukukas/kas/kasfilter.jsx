import { RotateCcw } from 'lucide-react';
import SearchInput from '../../../../components/ui/searchinput';
import FilterSelect from '../../../../components/ui/filterselect';
import { SUMBER, KATEGORI_KAS } from '../../data/mockbukukas';
import { kelasInput } from '../../pengaduan/formkolom';

export const FILTER_AWAL = { cari: '', jenis: 'semua', kategori: 'semua', sumber: 'semua', dari: '', sampai: '' };

const OPSI_JENIS = [{ value: 'semua', label: 'Semua jenis' }, { value: 'pemasukan', label: 'Pemasukan' }, { value: 'pengeluaran', label: 'Pengeluaran' }];
const OPSI_KATEGORI = [{ value: 'semua', label: 'Semua kategori' }, ...KATEGORI_KAS.map((k) => ({ value: k, label: k }))];
const OPSI_SUMBER = [{ value: 'semua', label: 'Semua sumber dana' }, ...SUMBER.map((s) => ({ value: s.id, label: s.nama }))];

export const adaFilter = (f) => Object.keys(FILTER_AWAL).some((k) => f[k] !== FILTER_AWAL[k]);

// Panel filter transaksi. `nilai` = objek filter, `onUbah(patch)` memperbarui sebagian, `onReset` mengosongkan.
export default function KasFilter({ nilai, onUbah, onReset }) {
    return (
        <div className="space-y-3">
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                <SearchInput value={nilai.cari} onChange={(v) => onUbah({ cari: v })} label="Cari transaksi" placeholder="Cari nama transaksi atau keterangan" className="md:col-span-2 xl:col-span-2" />
                <FilterSelect label="Jenis transaksi" value={nilai.jenis} onChange={(v) => onUbah({ jenis: v })} options={OPSI_JENIS} />
                <FilterSelect label="Kategori" value={nilai.kategori} onChange={(v) => onUbah({ kategori: v })} options={OPSI_KATEGORI} />
            </div>
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_auto]">
                <FilterSelect label="Sumber dana" value={nilai.sumber} onChange={(v) => onUbah({ sumber: v })} options={OPSI_SUMBER} />
                <input type="date" value={nilai.dari} max={nilai.sampai || undefined} onChange={(e) => onUbah({ dari: e.target.value })} aria-label="Dari tanggal" className={`${kelasInput(false)} h-10 !py-0`} />
                <input type="date" value={nilai.sampai} min={nilai.dari || undefined} onChange={(e) => onUbah({ sampai: e.target.value })} aria-label="Sampai tanggal" className={`${kelasInput(false)} h-10 !py-0`} />
                <button type="button" onClick={onReset} disabled={!adaFilter(nilai)} className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-edge bg-white px-4 text-sm font-semibold text-navy transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50">
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />Reset filter
                </button>
            </div>
        </div>
    );
}
