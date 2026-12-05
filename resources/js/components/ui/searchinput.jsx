import { Search, X } from 'lucide-react';

// Kolom pencarian dengan tombol hapus.
export default function SearchInput({ value, onChange, placeholder = 'Cari…', label = 'Cari', className = '' }) {
    return (
        <div className={`relative ${className}`}>
            <label htmlFor="cari" className="sr-only">{label}</label>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7C8CA0]" aria-hidden="true" />
            <input
                id="cari"
                type="search"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                autoComplete="off"
                className="h-10 w-full rounded-xl border border-edge bg-white pl-10 pr-9 text-sm text-navy placeholder:text-[#94A3B8] transition-colors hover:border-primary focus:border-primary-dark focus:outline-none focus:ring-[3px] focus:ring-primary/30 [&::-webkit-search-cancel-button]:hidden"
            />
            {value && (
                <button
                    type="button"
                    onClick={() => onChange('')}
                    aria-label="Hapus pencarian"
                    className="absolute right-1.5 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-lg text-body hover:bg-surface hover:text-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                    <X className="h-4 w-4" aria-hidden="true" />
                </button>
            )}
        </div>
    );
}