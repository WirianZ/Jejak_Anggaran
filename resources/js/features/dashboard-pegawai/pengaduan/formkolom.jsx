// Pembungkus kolom form (label, petunjuk, pesan galat) dan gaya input untuk form pengaduan.
export const kelasInput = (galat) =>
    `w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-[#94A3B8] transition-colors focus:outline-none focus:ring-[3px] read-only:cursor-not-allowed read-only:bg-surface read-only:text-muted ${
        galat ? 'border-alert focus:ring-alert/25' : 'border-edge hover:border-primary focus:border-primary-dark focus:ring-primary/30'
    }`;

export default function FormKolom({ id, label, galat, petunjuk, children }) {
    return (
        <div>
            <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">{label}</label>
            {children}
            {galat ? (
                <p id={`${id}-galat`} role="alert" className="mt-1.5 text-[13px] font-medium text-alert">{galat}</p>
            ) : (
                petunjuk && <p id={`${id}-petunjuk`} className="mt-1.5 text-[13px] text-muted">{petunjuk}</p>
            )}
        </div>
    );
}

export const tombolUtama =
    'inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-cta bg-cta px-5 text-sm font-semibold text-white transition-colors hover:border-cta-hover hover:bg-cta-hover focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50';
export const tombolSekunder =
    'inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-edge bg-white px-5 text-sm font-semibold text-navy transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50';
