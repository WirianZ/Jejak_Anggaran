// Kartu ringkasan yang juga berfungsi sebagai tombol filter daftar surat.
export default function SummaryCard({ nilai, label, keterangan, ikon, warna, aktif, onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={aktif}
            className={`group flex w-full flex-col rounded-2xl border bg-white p-4 text-left shadow-sm transition-all focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/40 sm:p-5 ${
                aktif ? 'border-blue-500 ring-2 ring-blue-100' : 'border-slate-200 hover:border-blue-200 hover:shadow-md'
            }`}
        >
            <span className="flex w-full items-center justify-between gap-2">
                <span className="truncate text-xs font-bold text-slate-500">{label}</span>
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${warna}`}>{ikon}</span>
            </span>
            <span className="mt-2 text-2xl font-extrabold leading-none tracking-tight text-slate-900 tabular-nums sm:text-3xl">{nilai}</span>
            <span className="mt-1.5 block text-xs leading-snug text-slate-500">{keterangan}</span>
        </button>
    );
}