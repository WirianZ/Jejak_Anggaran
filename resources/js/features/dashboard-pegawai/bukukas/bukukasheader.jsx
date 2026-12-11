import FilterSelect from '../../../components/ui/filterselect';

// Judul halaman + pilihan tahun anggaran. Breadcrumb sudah ditampilkan di header global (EmployeeHeader).
export default function BukuKasHeader({ tahun, daftarTahun, onTahun }) {
    return (
        <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
                <h1 className="text-2xl font-bold tracking-[-0.02em] text-navy">Buku Kas</h1>
                <p className="mt-1 max-w-xl text-sm text-body">Pantau kas desa, penggunaan anggaran per sektor, dan pencairan sumber pendapatan dalam satu tempat.</p>
            </div>
            <div className="w-full sm:w-52">
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.06em] text-muted" aria-hidden="true">Tahun anggaran</p>
                <FilterSelect label="Tahun anggaran" value={String(tahun)} onChange={(v) => onTahun(Number(v))} options={daftarTahun.map((t) => ({ value: String(t), label: `Tahun ${t}` }))} />
            </div>
        </div>
    );
}
