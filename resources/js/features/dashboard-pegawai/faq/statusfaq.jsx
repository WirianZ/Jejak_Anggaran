import { Eye, EyeOff } from 'lucide-react';

export default function StatusFaq({ tampil }) {
    const kelas = tampil
        ? 'border-emerald-200/80 bg-emerald-50 text-emerald-700'
        : 'border-slate-200 bg-slate-50 text-slate-500';
    const Ikon = tampil ? Eye : EyeOff;
    return (
        <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${kelas}`}>
            <Ikon className="h-3 w-3 shrink-0" aria-hidden="true" />
            {tampil ? 'Tampil' : 'Sembunyi'}
        </span>
    );
}
