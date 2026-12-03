import { useState } from 'react';

const ICON_PATHS = {
    id: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><circle cx="9" cy="11" r="2" /><path d="M6.5 16c.6-1.4 1.6-2 2.5-2s1.9.6 2.5 2M14 10h4M14 13.5h3" /></>,
    user: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></>,
    phone: <><path d="M6.5 3h2.8l1.4 4-2 1.3a11 11 0 0 0 5 5l1.3-2 4 1.4v2.8a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.5 5.2 2 2 0 0 1 6.5 3z" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M4 7l8 6 8-6" /></>,
    pin: <><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" /></>,
    key: <><circle cx="8" cy="15" r="4" /><path d="M11 12l8-8M16 7l2.5 2.5M14 9l2 2" /></>,
    lock: <><rect x="5" y="11" width="14" height="9" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
    calendar: <><rect x="3.5" y="5" width="17" height="15" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>,
    gender: <><circle cx="9" cy="9" r="4" /><path d="M12 12l6-6M14 6h4v4M9 13v7M6 17h6" /></>,
    pray: <><path d="M12 3v18M7 8h10" /><path d="M5 21h14" /></>,
};

function LeadingIcon({ name }) {
    if (!name) return null;
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#7C8CA0]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {ICON_PATHS[name]}
        </svg>
    );
}

export const inputClass = (error) =>
    `h-[46px] w-full rounded-xl border bg-white px-4 text-[15px] text-navy placeholder:text-[#94A3B8] transition-colors focus:outline-none focus:ring-[3px] read-only:cursor-not-allowed read-only:bg-surface read-only:text-muted ${
        error
            ? 'border-alert focus:ring-alert/25'
            : 'border-edge hover:border-primary focus:border-primary-dark focus:ring-primary/30'
    }`;

function Wrapper({ id, label, error, hint, aside, children }) {
    return (
        <div>
            <div className="mb-2 flex items-center justify-between gap-3">
                <label htmlFor={id} className="block text-sm font-semibold text-navy">
                    {label}
                </label>
                {aside}
            </div>
            {children}
            {error ? (
                <p id={`${id}-error`} role="alert" className="mt-2 text-[13px] font-medium text-alert">
                    {error}
                </p>
            ) : (
                hint && (
                    <p id={`${id}-hint`} className="mt-2 text-[13px] text-muted">
                        {hint}
                    </p>
                )
            )}
        </div>
    );
}

const describedBy = (id, error, hint) => (error ? `${id}-error` : hint ? `${id}-hint` : undefined);

export function TextField({ id, label, error, hint, icon, aside, className = '', ...props }) {
    return (
        <Wrapper id={id} label={label} error={error} hint={hint} aside={aside}>
            <div className="relative">
                <LeadingIcon name={icon} />
                <input
                    id={id}
                    name={id}
                    aria-invalid={error ? 'true' : undefined}
                    aria-describedby={describedBy(id, error, hint)}
                    className={`${inputClass(error)} ${icon ? 'pl-11' : ''} ${className}`}
                    {...props}
                />
            </div>
        </Wrapper>
    );
}

export function SelectField({ id, label, error, hint, icon, aside, options = [], placeholder = 'Pilih…', ...props }) {
    return (
        <Wrapper id={id} label={label} error={error} hint={hint} aside={aside}>
            <div className="relative">
                <LeadingIcon name={icon} />
                <select
                    id={id}
                    name={id}
                    aria-invalid={error ? 'true' : undefined}
                    aria-describedby={describedBy(id, error, hint)}
                    className={`${inputClass(error)} appearance-none pr-10 ${icon ? 'pl-11' : ''} ${props.value ? '' : 'text-[#94A3B8]'}`}
                    {...props}
                >
                    <option value="">{placeholder}</option>
                    {options.map((o) => (
                        <option key={o} value={o} className="text-navy">{o}</option>
                    ))}
                </select>
                <svg viewBox="0 0 24 24" aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7C8CA0]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9l6 6 6-6" />
                </svg>
            </div>
        </Wrapper>
    );
}

export function PasswordField({ id, label, error, hint, aside, icon = 'lock', ...props }) {
    const [show, setShow] = useState(false);

    return (
        <Wrapper id={id} label={label} error={error} hint={hint} aside={aside}>
            <div className="relative">
                <LeadingIcon name={icon} />
                <input
                    id={id}
                    name={id}
                    type={show ? 'text' : 'password'}
                    aria-invalid={error ? 'true' : undefined}
                    aria-describedby={describedBy(id, error, hint)}
                    className={`${inputClass(error)} ${icon ? 'pl-11' : ''} pr-12`}
                    {...props}
                />
                <button
                    type="button"
                    onClick={() => setShow((v) => !v)}
                    aria-label={show ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                    aria-pressed={show}
                    className="absolute inset-y-1 right-1 grid w-10 place-items-center rounded-lg text-body transition-colors hover:text-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        {show ? (
                            <>
                                <path d="M3 3l18 18" />
                                <path d="M10.6 6.2A9.8 9.8 0 0 1 12 6c5 0 8.5 4 9.5 6a12 12 0 0 1-2.6 3.3M6.6 6.9A12.2 12.2 0 0 0 2.5 12c1 2 4.5 6 9.5 6 1.5 0 2.8-.4 4-.9" />
                                <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
                            </>
                        ) : (
                            <>
                                <path d="M2.5 12C3.5 10 7 6 12 6s8.5 4 9.5 6c-1 2-4.5 6-9.5 6s-8.5-4-9.5-6z" />
                                <circle cx="12" cy="12" r="3" />
                            </>
                        )}
                    </svg>
                </button>
            </div>
        </Wrapper>
    );
}

export const submitClass =
    'inline-flex h-12 w-full items-center justify-center rounded-xl border border-cta bg-cta text-base font-semibold text-white transition-colors hover:border-cta-hover hover:bg-cta-hover focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60';

// Hanya angka, maksimal 16 digit (NIK).
export const digitsOnly = (value, max) => value.replace(/\D/g, '').slice(0, max);