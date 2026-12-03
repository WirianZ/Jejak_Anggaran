import { ImagePlus, MapPin } from 'lucide-react';
import { STATUS_META, formatPct } from '../../landing/sections/radarsection/radardata';

// Satu kartu proyek. Diklik = membuka pop-up laporan untuk proyek ini.
export default function ProjectCard({ project, onSelect }) {
    const { id, name, status, progress, location, description } = project;
    const meta = STATUS_META[status] ?? STATUS_META.berjalan;

    return (
        <button
            type="button"
            onClick={() => onSelect(id)}
            aria-haspopup="dialog"
            className="flex h-full w-full flex-col rounded-2xl border border-line bg-white p-4 text-left shadow-[0_2px_8px_rgba(24,50,75,0.06)] transition-all duration-200 hover:border-primary hover:shadow-[0_8px_20px_-12px_rgba(24,50,75,0.3)] focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/40 sm:p-5"
        >
            <span className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D5E5F4] bg-soft px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-navy">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: meta.color }} aria-hidden="true" />
                    {meta.label}
                </span>
                <span className="rounded-full bg-navy px-2.5 py-0.5 text-[10px] font-extrabold tabular-nums text-white">
                    {formatPct(progress)} selesai
                </span>
            </span>

            <span className="mt-3 block text-base font-bold leading-snug tracking-[-0.01em] text-navy">{name}</span>

            {description && (
                <span className="mt-1.5 line-clamp-2 block text-[13px] leading-snug text-body">{description}</span>
            )}

            <span className="mt-3 flex items-center gap-1.5 text-xs text-body">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-primary-dark" strokeWidth={2} aria-hidden="true" />
                <span className="truncate">{location}</span>
            </span>

            <span className="mt-3 mb-4 block h-1.5 w-full overflow-hidden rounded-full bg-surface" aria-hidden="true">
                <span className="block h-full rounded-full" style={{ width: `${progress}%`, backgroundColor: meta.color }} />
            </span>

            <span className="mt-auto flex items-center gap-1.5 border-t border-line pt-3 text-[13px] font-semibold text-cta">
                <ImagePlus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                Unggah laporan
            </span>
        </button>
    );
}