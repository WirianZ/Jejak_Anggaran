// Pembungkus kolom form (label, petunjuk, pesan galat) dan gaya input modern yang seragam.
export const kelasInput = (galat) =>
    `w-full rounded-xl border bg-slate-50/70 px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-[3px] read-only:cursor-not-allowed read-only:bg-slate-100 read-only:text-slate-500 sm:text-sm ${
        galat
            ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
            : 'border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:ring-blue-500/20'
    }`;

export default function FormKolom({ id, label, galat, petunjuk, children }) {
    return (
        <div className="min-w-0">
            <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold text-slate-800">{label}</label>
            {children}
            {galat ? (
                <p id={`${id}-galat`} role="alert" className="mt-1.5 text-xs font-medium text-rose-600">{galat}</p>
            ) : (
                petunjuk && <p id={`${id}-petunjuk`} className="mt-1.5 text-xs leading-relaxed text-slate-500">{petunjuk}</p>
            )}
        </div>
    );
}

export const tombolUtama =
    'inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:h-10 sm:text-[13px]';
export const tombolSekunder =
    'inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30 disabled:cursor-not-allowed disabled:opacity-50 sm:h-10 sm:text-[13px]';
