export const kolom = 'mt-1.5 w-full rounded-xl border border-edge bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-[#94A3B8] focus:border-primary-dark focus:outline-none focus:ring-[3px] focus:ring-primary/30';

export default function Field({ label, wajib, opsional, hint, galat, children }) {
    return (
        <label className="block text-[13px] font-semibold text-navy">
            {label}{wajib && <span className="text-alert"> *</span>}{opsional && <span className="ml-1.5 text-xs font-normal text-muted">Opsional</span>}
            {children}
            {hint && <span className="mt-1 block text-xs font-normal text-muted">{hint}</span>}
            {galat && <span role="alert" className="mt-1 block text-xs font-medium text-alert">{galat}</span>}
        </label>
    );
}