import { Check, Eye, EyeOff } from 'lucide-react';

const opsi = [
    { nilai: true, label: 'Tampil', ikon: Eye },
    { nilai: false, label: 'Sembunyi', ikon: EyeOff },
];

export default function PilihStatus({ nilai, onChange }) {
    return (
        <div role="radiogroup" aria-label="Status publikasi" className="grid grid-cols-2 gap-2.5">
            {opsi.map((o) => {
                const on = nilai === o.nilai;
                return (
                    <button
                        key={o.label}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => onChange(o.nilai)}
                        className={`flex h-11 items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30 sm:h-10 ${
                            on
                                ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-2xs'
                                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                    >
                        <o.ikon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{o.label}</span>
                        {on && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                    </button>
                );
            })}
        </div>
    );
}
