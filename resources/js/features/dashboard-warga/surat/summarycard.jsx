// Kartu ringkasan (ringkas) yang juga berfungsi sebagai tombol filter daftar surat.
export default function SummaryCard({ nilai, label, keterangan, ikon, warna, aktif, onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={aktif}
            className={`group flex w-full items-center gap-3 rounded-xl border bg-white px-4 py-3 text-left shadow-sm transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${
                aktif ? 'border-cta ring-1 ring-cta' : 'border-[#E2E8F0] hover:border-primary'
            }`}
        >
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${warna}`}>{ikon}</span>
            <span className="min-w-0">
                <span className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold leading-none tracking-[-0.02em] text-navy">{nilai}</span>
                    <span className="truncate text-[13px] font-semibold text-navy">{label}</span>
                </span>
                <span className="mt-1 block truncate text-xs text-muted">{keterangan}</span>
            </span>
        </button>
    );
}