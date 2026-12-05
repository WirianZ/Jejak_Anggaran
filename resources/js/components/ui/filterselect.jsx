import { useId } from 'react';
import { ChevronDown } from 'lucide-react';

// Filter berbentuk dropdown. options: [{ value, label }]
export default function FilterSelect({ label, value, onChange, options, className = '' }) {
    const id = useId();
    return (
        <div className={`relative ${className}`}>
            <label htmlFor={id} className="sr-only">{label}</label>
            <select
                id={id}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="h-10 w-full appearance-none rounded-xl border border-edge bg-white pl-3.5 pr-9 text-sm font-medium text-navy transition-colors hover:border-primary focus:border-primary-dark focus:outline-none focus:ring-[3px] focus:ring-primary/30"
            >
                {options.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7C8CA0]" aria-hidden="true" />
        </div>
    );
}