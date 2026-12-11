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
        <section aria-label="Cari dan saring proyek" className="space-y-3 rounded-2xl border border-line bg-white p-4 shadow-sm sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row">
                <SearchInput value={nilai.kata} onChange={(v) => onUbah({ kata: v })} placeholder="Cari nama proyek…" label="Cari nama proyek" className="flex-1" />
                <FilterSelect label="Urutkan proyek" value={nilai.urut} onChange={(v) => onUbah({ urut: v })} options={OPSI_URUT} className="sm:w-60" />
            </div>
            <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-5">
                <FilterSelect label="Status proyek" value={nilai.status} onChange={(v) => onUbah({ status: v })} options={[semua('Semua status'), ...URUTAN_STATUS_PROYEK.map((s) => ({ value: s, label: STATUS_PROYEK[s].label }))]} />
                <FilterSelect label="Kategori proyek" value={nilai.kategori} onChange={(v) => onUbah({ kategori: v })} options={[semua('Semua kategori'), ...KATEGORI_PROYEK.map((k) => ({ value: k, label: k }))]} />
                <FilterSelect label="Wilayah atau dusun" value={nilai.dusun} onChange={(v) => onUbah({ dusun: v })} options={[semua('Semua dusun'), ...DUSUN.map((d) => ({ value: d, label: `Dusun ${d}` }))]} />
                <FilterSelect label="Tahun anggaran" value={nilai.tahun} onChange={(v) => onUbah({ tahun: v })} options={[semua('Semua tahun'), ...TAHUN_ANGGARAN.map((t) => ({ value: String(t), label: `TA ${t}` }))]} />
                <button
                    type="button"
                    onClick={onReset}
                    disabled={!adaFilterAktif(nilai)}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-edge bg-white px-4 text-sm font-semibold text-navy transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Reset filter
                </button>
            </div>
            <p className="text-[13px] text-muted" aria-live="polite">
                <span className="font-semibold text-navy">{jumlah}</span> proyek ditemukan
            </p>
        </section>
    );
}
