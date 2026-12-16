import FilterSelect from '../../../components/ui/filterselect';

// Judul halaman + pilihan tahun anggaran. Breadcrumb sudah ditampilkan di header global (EmployeeHeader).
export default function BukuKasHeader({ tahun, daftarTahun, onTahun }) {
    return (
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                        Buku Kas
                    </h1>
                    <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                        APBDes Transparan
                    </span>
                </div>
                <p className="mt-1 max-w-xl text-xs text-slate-500 sm:text-[13px]">
                    Pantau kas desa, penggunaan anggaran per sektor, dan pencairan sumber pendapatan dalam satu tempat.
                </p>
            </div>
            <div className="w-full shrink-0 sm:w-48">
                <p className="mb-1 text-[10.5px] font-bold uppercase tracking-wider text-slate-400" aria-hidden="true">Tahun anggaran</p>
                <FilterSelect
                    label="Tahun anggaran"
                    value={String(tahun)}
                    onChange={(v) => onTahun(Number(v))}
                    options={daftarTahun.map((t) => ({ value: String(t), label: `Tahun ${t}` }))}
                />
            </div>
        </header>
    );
}
