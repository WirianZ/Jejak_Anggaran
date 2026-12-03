import { ImagePlus } from 'lucide-react';

const btnPrimary =
    'inline-flex h-10 w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-cta bg-cta px-5 text-[13px] font-semibold text-white transition-colors hover:border-cta-hover hover:bg-cta-hover focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2 sm:w-auto';

// Judul + keterangan di kiri, tombol Unggah Laporan di pojok kanan.
export default function PartisipasiHeader({ onUploadClick }) {
    return (
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
            <div className="max-w-xl">
                <h2
                    id="partisipasi-title"
                    className="text-balance text-[clamp(20px,2.3vw,28px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-navy"
                >
                    Partisipasi Warga
                </h2>
                <p className="mt-2 text-[13px] leading-[1.6] text-body">
                    Bantu awasi pembangunan desa. Pilih proyek di bawah, lalu unggah foto kondisi di lapangan
                    beserta catatan dan lokasinya.
                </p>
            </div>

            <button type="button" onClick={onUploadClick} className={btnPrimary}>
                <ImagePlus className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                Unggah Laporan
            </button>
        </header>
    );
}