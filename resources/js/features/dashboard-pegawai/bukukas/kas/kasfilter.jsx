import { RotateCcw } from 'lucide-react';
import SearchInput from '../../../../components/ui/searchinput';
import FilterSelect from '../../../../components/ui/filterselect';
import DatePicker from '../../../../components/ui/datepicker';
import { SUMBER, KATEGORI_KAS } from '../../data/mockbukukas';

export const FILTER_AWAL = { cari: '', jenis: 'semua', kategori: 'semua', sumber: 'semua', dari: '', sampai: '' };

const OPSI_JENIS = [{ value: 'semua', label: 'Semua jenis' }, { value: 'pemasukan', label: 'Pemasukan' }, { value: 'pengeluaran', label: 'Pengeluaran' }];
const OPSI_KATEGORI = [{ value: 'semua', label: 'Semua kategori' }, ...KATEGORI_KAS.map((k) => ({ value: k, label: k }))];
const OPSI_SUMBER = [{ value: 'semua', label: 'Semua sumber dana' }, ...SUMBER.map((s) => ({ value: s.id, label: s.nama }))];

export const adaFilter = (f) => Object.keys(FILTER_AWAL).some((k) => f[k] !== FILTER_AWAL[k]);

// Panel filter transaksi. `nilai` = objek filter, `onUbah(patch)` memperbarui sebagian, `onReset` mengosongkan.
export default function KasFilter({ nilai, onUbah, onReset }) {
    return (
        <div className="space-y-2.5 sm:space-y-3">
            <div className="grid grid-cols-1 gap-2.5 sm:gap-3 md:grid-cols-2 xl:grid-cols-12">
                <SearchInput
                    value={nilai.cari}
                    onChange={(v) => onUbah({ cari: v })}
                    label="Cari transaksi"
                    placeholder="Cari nama transaksi atau keterangan"
                    className="md:col-span-2 xl:col-span-6"
                />
                <FilterSelect
                    label="Jenis transaksi"
                    value={nilai.jenis}
                    onChange={(v) => onUbah({ jenis: v })}
                    options={OPSI_JENIS}
                    className="xl:col-span-3"
                />
                <FilterSelect
                    label="Kategori"
                    value={nilai.kategori}
                    onChange={(v) => onUbah({ kategori: v })}
                    options={OPSI_KATEGORI}
                    className="xl:col-span-3"
                />
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:gap-3 md:grid-cols-2 xl:grid-cols-12">
                <FilterSelect
                    label="Sumber dana"
                    value={nilai.sumber}
                    onChange={(v) => onUbah({ sumber: v })}
                    options={OPSI_SUMBER}
                    className="md:col-span-2 xl:col-span-4"
                />
                <DatePicker
                    value={nilai.dari}
                    max={nilai.sampai || undefined}
                    onChange={(v) => onUbah({ dari: v })}
                    label="Dari tanggal"
                    placeholder="Dari tanggal"
                    className="xl:col-span-3"
                />
                <DatePicker
                    value={nilai.sampai}
                    min={nilai.dari || undefined}
                    onChange={(v) => onUbah({ sampai: v })}
                    label="Sampai tanggal"
                    placeholder="Sampai tanggal"
                    align="right"
                    className="xl:col-span-3"
                />
                <button
                    type="button"
                    onClick={onReset}
                    disabled={!adaFilter(nilai)}
                    className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30 disabled:cursor-not-allowed disabled:opacity-50 md:col-span-2 sm:h-10 xl:col-span-2"
                >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Reset
                </button>
            </div>
        </div>
    );
}
