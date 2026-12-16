import { RotateCcw } from 'lucide-react';
import SearchInput from '../../../components/ui/searchinput';
import FilterSelect from '../../../components/ui/filterselect';
import { DUSUN, KATEGORI_PROYEK, TAHUN_ANGGARAN } from './proyekdata';
import { STATUS_PROYEK, URUTAN_STATUS_PROYEK } from './proyekstatus';

export const FILTER_AWAL = { kata: '', status: 'semua', kategori: 'semua', dusun: 'semua', tahun: 'semua', urut: 'terbaru' };

const OPSI_URUT = [
    { value: 'terbaru', label: 'Urutkan: Terbaru' },
    { value: 'nama', label: 'Urutkan: Nama A–Z' },
    { value: 'anggaran', label: 'Urutkan: Anggaran terbesar' },
    { value: 'progres', label: 'Urutkan: Progres tertinggi' },
];

export const adaFilterAktif = (f) => Object.keys(FILTER_AWAL).some((k) => k !== 'urut' && f[k] !== FILTER_AWAL[k]);

// Menyaring dan mengurutkan proyek. Dipisah dari tampilan agar mudah diganti dengan query server nanti.
export function saringProyek(daftar, f) {
    const kata = f.kata.trim().toLowerCase();
    const hasil = daftar.filter(
        (p) =>
            (!kata || p.nama.toLowerCase().includes(kata)) &&
            (f.status === 'semua' || p.status === f.status) &&
            (f.kategori === 'semua' || p.kategori === f.kategori) &&
            (f.dusun === 'semua' || p.dusun === f.dusun) &&
            (f.tahun === 'semua' || String(p.tahun) === f.tahun),
    );
    const urutan = {
        terbaru: (a, b) => b.mulai.localeCompare(a.mulai),
        nama: (a, b) => a.nama.localeCompare(b.nama, 'id'),
        anggaran: (a, b) => b.anggaran - a.anggaran,
        progres: (a, b) => b.progres - a.progres,
    };
    return [...hasil].sort(urutan[f.urut] ?? urutan.terbaru);
}

const semua = (label) => ({ value: 'semua', label });

export default function ProyekFilter({ nilai, onUbah, onReset, jumlah }) {
    return (
        <section aria-label="Cari dan saring proyek" className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="grid grid-cols-1 gap-2.5 sm:gap-3 md:grid-cols-12">
                <SearchInput value={nilai.kata} onChange={(v) => onUbah({ kata: v })} placeholder="Cari nama proyek…" label="Cari nama proyek" className="md:col-span-7 xl:col-span-8" />
                <FilterSelect label="Urutkan proyek" value={nilai.urut} onChange={(v) => onUbah({ urut: v })} options={OPSI_URUT} className="md:col-span-5 xl:col-span-4" />
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 xl:grid-cols-[repeat(4,1fr)_auto]">
                <FilterSelect label="Status proyek" value={nilai.status} onChange={(v) => onUbah({ status: v })} options={[semua('Semua status'), ...URUTAN_STATUS_PROYEK.map((s) => ({ value: s, label: STATUS_PROYEK[s].label }))]} />
                <FilterSelect label="Kategori proyek" value={nilai.kategori} onChange={(v) => onUbah({ kategori: v })} options={[semua('Semua kategori'), ...KATEGORI_PROYEK.map((k) => ({ value: k, label: k }))]} />
                <FilterSelect label="Wilayah atau dusun" value={nilai.dusun} onChange={(v) => onUbah({ dusun: v })} options={[semua('Semua dusun'), ...DUSUN.map((d) => ({ value: d, label: `Dusun ${d}` }))]} />
                <FilterSelect label="Tahun anggaran" value={nilai.tahun} onChange={(v) => onUbah({ tahun: v })} options={[semua('Semua tahun'), ...TAHUN_ANGGARAN.map((t) => ({ value: String(t), label: `TA ${t}` }))]} />
                <button
                    type="button"
                    onClick={onReset}
                    disabled={!adaFilterAktif(nilai)}
                    className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30 disabled:cursor-not-allowed disabled:opacity-50 sm:col-span-2 sm:h-10 xl:col-span-1 xl:w-auto"
                >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Reset
                </button>
            </div>
            <p className="text-xs text-slate-500" aria-live="polite">
                <span className="font-semibold text-slate-900 tabular-nums">{jumlah}</span> proyek ditemukan
            </p>
        </section>
    );
}
