import SearchInput from '../../../components/ui/searchinput';
import FilterSelect from '../../../components/ui/filterselect';
import { STATUS_SURAT } from '../shared/suratstatus';
import { kolomTanggal, tombolKecil } from './gaya';

const OPSI_STATUS = [{ value: 'semua', label: 'Semua status' }, ...Object.entries(STATUS_SURAT).map(([value, s]) => ({ value, label: s.label }))];

function RentangTanggal({ label, nilai, onChange, nonaktif, keterangan }) {
    return (
        <fieldset disabled={nonaktif} className="min-w-0">
            <legend className="text-[13px] font-semibold text-navy">{label}</legend>
            <div className="mt-1.5 flex items-center gap-2">
                <input
                    type="date"
                    aria-label={`${label}, dari tanggal`}
                    value={nilai.dari}
                    max={nilai.sampai || undefined}
                    onChange={(e) => onChange({ ...nilai, dari: e.target.value })}
                    className={kolomTanggal}
                />
                <span className="text-muted" aria-hidden="true">–</span>
                <input
                    type="date"
                    aria-label={`${label}, sampai tanggal`}
                    value={nilai.sampai}
                    min={nilai.dari || undefined}
                    onChange={(e) => onChange({ ...nilai, sampai: e.target.value })}
                    className={kolomTanggal}
                />
            </div>
            {keterangan && <p className="mt-1 text-xs text-muted">{keterangan}</p>}
        </fieldset>
    );
}

// Pencarian dan semua filter daftar pengajuan. Kata kunci, jenis, dan status diproses di server (lewat `muat`);
// rentang tanggal disaring di browser terhadap data pada halaman yang sedang tampil.
export default function FilterMeja({ kata, setKata, filter, opsiJenis, muat, tanggal, setTanggal, prosesTersedia, adaFilter, adaTanggal, reset }) {
    return (
        <div className="space-y-4 p-5 sm:p-6">
            <div className="grid gap-3 md:grid-cols-[1fr_220px_200px]">
                <SearchInput value={kata} onChange={setKata} label="Cari pengajuan" placeholder="Cari nama warga atau nomor pengajuan" />
                <FilterSelect
                    label="Saring jenis surat"
                    value={filter.jenis ?? 'semua'}
                    onChange={(v) => muat({ jenis: v })}
                    options={[{ value: 'semua', label: 'Semua jenis surat' }, ...opsiJenis]}
                />
                <FilterSelect label="Saring status" value={filter.status ?? 'semua'} onChange={(v) => muat({ status: v })} options={OPSI_STATUS} />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <RentangTanggal label="Tanggal pengajuan" nilai={tanggal.aju} onChange={(v) => setTanggal({ ...tanggal, aju: v })} />
                <RentangTanggal
                    label="Tanggal pemrosesan"
                    nilai={tanggal.proses}
                    onChange={(v) => setTanggal({ ...tanggal, proses: v })}
                    nonaktif={!prosesTersedia}
                    keterangan={prosesTersedia ? undefined : 'Aktif setelah server mengirim tanggal pemrosesan.'}
                />
            </div>

            {(adaFilter || adaTanggal) && (
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-muted">
                        {adaTanggal ? 'Filter tanggal hanya menyaring pengajuan pada halaman ini.' : 'Filter aktif.'}
                    </p>
                    <button type="button" onClick={reset} className={tombolKecil}>Atur ulang filter</button>
                </div>
            )}
        </div>
    );
}
