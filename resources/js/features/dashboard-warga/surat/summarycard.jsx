// Kartu ringkasan yang juga berfungsi sebagai tombol filter daftar surat.
export default function SummaryCard({ nilai, label, keterangan, ikon, warna, aktif, onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={aktif}
            className={`group flex w-full items-center gap-4 rounded-2xl border bg-white p-5 text-left shadow-sm transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${
                aktif ? 'border-cta ring-1 ring-cta' : 'border-[#E2E8F0] hover:border-primary'
            }`}
        >
            <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${warna}`}>{ikon}</span>
            <span className="min-w-0">
                <span className="block text-3xl font-bold leading-none tracking-[-0.02em] text-navy">{nilai}</span>
                <span className="mt-1.5 block text-sm font-semibold text-navy">{label}</span>
                <span className="block text-xs text-muted">{keterangan}</span>
            </span>
        </button>
    );
}