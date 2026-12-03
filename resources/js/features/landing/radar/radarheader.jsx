import { Camera, MapPinned, ImagePlus } from 'lucide-react';

const btnPrimary =
    'inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-cta bg-cta px-5 text-[13px] sm:h-auto font-semibold text-white transition-colors hover:border-cta-hover hover:bg-cta-hover focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2';

function StatChip({ icon: Icon, value, label }) {
    return (
        <div className="flex min-w-[130px] flex-1 items-center gap-2.5 rounded-xl border border-line bg-white px-3 py-2 shadow-[0_2px_8px_rgba(24,50,75,0.06)]">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-soft text-primary-dark" aria-hidden="true">
                <Icon className="h-4 w-4" strokeWidth={1.9} />
            </span>
            <div>
                <p className="text-lg font-extrabold leading-none tracking-[-0.02em] text-navy tabular-nums">{value}</p>
                <p className="mt-0.5 text-[10px] font-semibold text-body">{label}</p>
            </div>
        </div>
    );
}

export default function RadarHeader({ projectCount, photoCount, onUploadClick }) {
    return (
        <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D5E5F4] bg-soft px-3 py-1.5">
                    <span className="h-[6px] w-[6px] rounded-full bg-primary-dark" aria-hidden="true" />
                    <span className="text-[11px] font-bold tracking-[0.08em] text-navy">RADAR PEMBANGUNAN</span>
                </div>

                <h2
                    id="radar-title"
                    className="mt-3 text-balance text-[clamp(20px,2.3vw,28px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-navy"
                >
                    Pantau Pembangunan <span className="text-primary-dark">Langsung dari Lokasinya</span>
                </h2>

                <p className="mt-2 text-[13px] leading-[1.6] text-body">
                    Lihat titik proyek yang sedang dikerjakan di peta desa, cek kemajuan dan serapan
                    anggarannya, lalu bantu awasi dengan mengunggah foto kondisi di lapangan.
                </p>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-stretch lg:shrink-0">
                <div className="flex gap-2.5">
                    <StatChip icon={MapPinned} value={projectCount} label="Titik Pembangunan" />
                    <StatChip icon={Camera} value={photoCount} label="Foto Audit Warga" />
                </div>
                <button type="button" onClick={onUploadClick} className={btnPrimary}>
                    <ImagePlus className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                    Unggah Temuan Foto
                </button>
            </div>
        </header>
    );
}
