import { RotateCcw } from 'lucide-react';
import SearchInput from '../../../components/ui/searchinput';
import FilterSelect from '../../../components/ui/filterselect';
import DatePicker from '../../../components/ui/datepicker';
import { STATUS_SURAT } from '../shared/suratstatus';

const OPSI_STATUS = [{ value: 'semua', label: 'Semua status' }, ...Object.entries(STATUS_SURAT).map(([value, s]) => ({ value, label: s.label }))];

function RentangTanggal({ label, nilai, onChange, nonaktif, keterangan }) {
    return (
        <fieldset disabled={nonaktif} className="min-w-0 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
            <legend className="px-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">{label}</legend>
            <div className="mt-1 grid grid-cols-1 items-center gap-2 min-[420px]:grid-cols-[1fr_auto_1fr]">
                <DatePicker
                    label={`${label}, dari tanggal`}
                    placeholder="Dari tanggal"
                    value={nilai.dari}
                    max={nilai.sampai || undefined}
                    disabled={nonaktif}
                    onChange={(v) => onChange({ ...nilai, dari: v })}
                />
                <span className="hidden text-center text-xs font-semibold text-slate-400 min-[420px]:inline" aria-hidden="true">–</span>
                <DatePicker
                    label={`${label}, sampai tanggal`}
                    placeholder="Sampai tanggal"
                    value={nilai.sampai}
                    min={nilai.dari || undefined}
                    disabled={nonaktif}
                    align="right"
                    onChange={(v) => onChange({ ...nilai, sampai: v })}
                />
            </div>
            {keterangan && <p className="mt-1.5 text-[11px] text-slate-400">{keterangan}</p>}
        </fieldset>
    );
}

// Pencarian dan semua filter daftar pengajuan. Kata kunci, jenis, dan status diproses di server (lewat `muat`);
// rentang tanggal disaring di browser terhadap data pada halaman yang sedang tampil.
export default function FilterMeja({ kata, setKata, filter, opsiJenis, muat, tanggal, setTanggal, prosesTersedia, adaFilter, adaTanggal, reset }) {
    return (
        <div className="space-y-3.5 p-4 sm:p-5">
            <div className="grid grid-cols-1 gap-2.5 sm:gap-3 md:grid-cols-2 xl:grid-cols-12">
                <SearchInput
                    value={kata}
                    onChange={setKata}
                    label="Cari pengajuan"
                    placeholder="Cari nama warga atau nomor pengajuan"
                    className="md:col-span-2 xl:col-span-6"
                />
                <FilterSelect
                    label="Saring jenis surat"
                    value={filter.jenis ?? 'semua'}
                    onChange={(v) => muat({ jenis: v })}
                    options={[{ value: 'semua', label: 'Semua jenis surat' }, ...opsiJenis]}
                    className="xl:col-span-3"
                />
                <FilterSelect
                    label="Saring status"
                    value={filter.status ?? 'semua'}
                    onChange={(v) => muat({ status: v })}
                    options={OPSI_STATUS}
                    className="xl:col-span-3"
                />
            </div>

            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                <RentangTanggal
                    label="Tanggal pengajuan"
                    nilai={tanggal.aju}
                    onChange={(v) => setTanggal({ ...tanggal, aju: v })}
                />
                <RentangTanggal
                    label="Tanggal pemrosesan"
                    nilai={tanggal.proses}
                    onChange={(v) => setTanggal({ ...tanggal, proses: v })}
                    nonaktif={!prosesTersedia}
                    keterangan={prosesTersedia ? undefined : 'Aktif setelah server mengirim tanggal pemrosesan.'}
                />
            </div>

            {(adaFilter || adaTanggal) && (
                <div className="flex flex-col gap-2.5 pt-0.5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-slate-500">
                        {adaTanggal ? 'Filter tanggal aktif diterapkan pada seluruh data pengajuan.' : 'Filter aktif diterapkan.'}
                    </p>
                    <button
                        type="button"
                        onClick={reset}
                        className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30 sm:h-9 sm:w-auto"
                    >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        Atur ulang filter
                    </button>
                </div>
            )}
        </div>
    );
}
