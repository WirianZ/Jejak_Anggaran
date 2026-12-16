import { ImagePlus, Megaphone } from 'lucide-react';

const btnPrimary =
    'inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/40 focus-visible:ring-offset-2 sm:h-10 sm:w-auto sm:text-[13px]';

const btnSecondary =
    'inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/40 focus-visible:ring-offset-2 sm:h-10 sm:w-auto sm:text-[13px]';

export default function PartisipasiHeader({ onUploadClick, onComplaintClick }) {
    return (
        <header className="flex flex-col gap-4 border-b border-slate-100 pb-4 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-xl">
                <h2
                    id="partisipasi-title"
                    className="text-base font-bold tracking-tight text-slate-900"
                >
                    Partisipasi Warga &amp; Pengawasan Proyek
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                    Pilih proyek di bawah untuk mengunggah foto lapangan, atau kirim pengaduan resmi kepada perangkat desa.
                </p>
            </div>

            <div className="flex w-full flex-col gap-2.5 sm:flex-row lg:w-auto lg:shrink-0">
                <button type="button" onClick={onComplaintClick} className={btnSecondary}>
                    <Megaphone className="h-4 w-4 text-rose-600" strokeWidth={2} aria-hidden="true" />
                    Buat Pengaduan
                </button>
                <button type="button" onClick={onUploadClick} className={btnPrimary}>
                    <ImagePlus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    Unggah Laporan
                </button>
            </div>
        </header>
    );
}