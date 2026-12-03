// Pembungkus label + pesan galat/petunjuk, dipakai semua kolom di pop-up laporan.
export const inputClass = (error) =>
    `w-full rounded-xl border bg-white px-3.5 text-sm text-navy placeholder:text-body/60 transition-colors focus:outline-none focus:ring-[3px] ${
        error
            ? 'border-red-500 focus:ring-red-500/20'
            : 'border-line hover:border-primary focus:border-primary-dark focus:ring-primary/25'
    }`;

export default function FormField({ id, label, error, children }) {
    return (
        <div>
            <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold text-navy">
                {label}
            </label>
            {children}
            {error && (
                <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}