import { ImagePlus, MapPin } from 'lucide-react';
import { STATUS_META, formatPct } from '../../landing/radar/radardata';

// Satu kartu proyek. Diklik = membuka pop-up laporan untuk proyek ini.
export default function ProjectCard({ project, onSelect }) {
    const { id, name, status, progress, location, description } = project;
    const meta = STATUS_META[status] ?? STATUS_META.berjalan;
    const selesai = status === 'selesai';

    return (
        <button
            type="button"
            onClick={() => onSelect(id)}
            aria-haspopup="dialog"
            className="group flex h-full w-full flex-col rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 text-left transition-all duration-200 hover:border-blue-200 hover:bg-white hover:shadow-sm focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/40 sm:p-5"
        >
            <span className="flex w-full items-center justify-between gap-3">
                <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${selesai ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-blue-200 bg-blue-50 text-blue-700'}`}>
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: meta.color }} aria-hidden="true" />
                    {meta.label}
                </span>
                <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold tabular-nums ${selesai ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-slate-200 bg-white text-slate-700'}`}>
                    {formatPct(progress)} selesai
                </span>
            </span>

            <span className="mt-3 block text-sm font-bold leading-snug tracking-tight text-slate-900 sm:text-[15px]">{name}</span>

            {description && (
                <span className="mt-1.5 line-clamp-2 block text-xs leading-relaxed text-slate-500">{description}</span>
            )}

            <span className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-blue-600" strokeWidth={2} aria-hidden="true" />
                <span className="truncate">{location}</span>
            </span>

            <span className="mb-4 mt-3 block h-2 w-full overflow-hidden rounded-full bg-slate-200/80" aria-hidden="true">
                <span className="block h-full rounded-full transition-all" style={{ width: `${progress}%`, backgroundColor: meta.color }} />
            </span>

            <span className="mt-auto flex w-full items-center gap-1.5 border-t border-slate-200/70 pt-3 text-xs font-semibold text-blue-600 group-hover:text-blue-700">
                <ImagePlus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                Unggah laporan lapangan
            </span>
        </button>
    );
}