// Pembungkus label + pesan galat/petunjuk, dipakai semua kolom di pop-up laporan.
export const inputClass = (error) =>
    `w-full rounded-xl border px-3.5 text-base text-slate-900 placeholder:text-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-[3px] sm:text-sm ${
        error
            ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-500/20'
            : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 focus:border-blue-500 focus:ring-primary/30'
    }`;

export default function FormField({ id, label, error, children }) {
    return (
        <div>
            <label htmlFor={id} className="mb-1.5 block text-xs font-bold text-slate-700">
                {label}
            </label>
            {children}
            {error && (
                <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                    {error}
                </p>
            )}
        </div>
    );
}