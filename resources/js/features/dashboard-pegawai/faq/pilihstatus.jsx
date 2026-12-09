import { Check, Eye, EyeOff } from 'lucide-react';

const opsi = [{ nilai: true, label: 'Tampil', ikon: Eye }, { nilai: false, label: 'Sembunyi', ikon: EyeOff }];

export default function PilihStatus({ nilai, onChange }) {
    return (
        <div role="radiogroup" aria-label="Status publikasi" className="grid grid-cols-2 gap-3">
            {opsi.map((o) => {
                const on = nilai === o.nilai;
                return (
                    <button key={o.label} type="button" role="radio" aria-checked={on} onClick={() => onChange(o.nilai)}
                        className={`flex h-11 items-center gap-2 rounded-xl border px-3.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${on ? 'border-primary bg-soft text-primary-dark' : 'border-edge bg-white text-navy hover:border-primary'}`}>
                        <o.ikon className="h-4 w-4" aria-hidden="true" />{o.label}{on && <Check className="h-4 w-4" aria-hidden="true" />}
                    </button>
                );
            })}
        </div>
    );
}