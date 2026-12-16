import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Search, X } from 'lucide-react';
import useDismiss from './usedismiss';

function normalisasi(options = []) {
    return options.map((o) => (typeof o === 'object' && o !== null ? { value: String(o.value ?? ''), label: String(o.label ?? o.value ?? '') } : { value: String(o), label: String(o) }));
}

// Komponen dropdown bergaya Select2 (dengan pencarian, navigasi keyboard, indikator centang,
// dan auto-flip ke atas bila ruang bawah sempit). Tanpa pustaka eksternal.
export default function Select2({
    id,
    name,
    value = '',
    onChange,
    options = [],
    placeholder = 'Pilih…',
    searchPlaceholder = 'Cari pilihan…',
    emptyText = 'Pilihan tidak ditemukan.',
    disabled = false,
    error = false,
    leadingIcon = null,
    clearable = false,
    size = 'md',
    ariaLabel,
    ariaInvalid,
    ariaDescribedBy,
    className = '',
    triggerClassName = '',
}) {
    const daftar = useMemo(() => normalisasi(options), [options]);
    const [buka, setBuka] = useState(false);
    const [cari, setCari] = useState('');
    const [sorot, setSorot] = useState(0);
    const [bukaAtas, setBukaAtas] = useState(false);

    const rootRef = useRef(null);
    const tombolRef = useRef(null);
    const cariRef = useRef(null);
    const listRef = useRef(null);

    const tutup = () => {
        setBuka(false);
        setCari('');
    };

    useDismiss(buka, rootRef, tutup, tombolRef);

    useEffect(() => {
        if (disabled && buka) tutup();
    }, [disabled, buka]);

    const hasil = useMemo(() => {
        const q = cari.trim().toLowerCase();
        return q ? daftar.filter((o) => o.label.toLowerCase().includes(q)) : daftar;
    }, [daftar, cari]);

    const nilaiStr = value == null ? '' : String(value);
    const terpilih = daftar.find((o) => o.value === nilaiStr) ?? null;

    useEffect(() => {
        if (!buka) return;
        const idx = hasil.findIndex((o) => o.value === nilaiStr);
        setSorot(idx >= 0 ? idx : 0);
    }, [cari, buka]); // eslint-disable-line react-hooks/exhaustive-deps

    useEffect(() => {
        if (!buka || !listRef.current) return;
        const item = listRef.current.children[sorot];
        item?.scrollIntoView?.({ block: 'nearest' });
    }, [sorot, buka]);

    const alih = () => {
        if (disabled) return;
        if (!buka) {
            const rect = tombolRef.current?.getBoundingClientRect();
            if (rect) {
                const sisaBawah = window.innerHeight - rect.bottom;
                setBukaAtas(sisaBawah < 250 && rect.top > 250);
            }
            setCari('');
            setBuka(true);
            if (daftar.length > 4) {
                setTimeout(() => cariRef.current?.focus(), 0);
            }
        } else {
            tutup();
        }
    };

    const pilih = (opt) => {
        onChange?.(opt.value);
        tutup();
        tombolRef.current?.focus();
    };

    const onKeyDown = (e) => {
        if (disabled) return;
        if (!buka && (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            alih();
            return;
        }
        if (!buka) return;
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSorot((s) => Math.min(s + 1, Math.max(0, hasil.length - 1)));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSorot((s) => Math.max(0, s - 1));
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (hasil[sorot]) pilih(hasil[sorot]);
        }
    };

    const tinggi = size === 'lg' ? 'h-[46px] sm:h-11 text-base sm:text-sm' : 'h-11 sm:h-10 text-base sm:text-sm';
    const punyaIkonKiri = Boolean(leadingIcon);
    const tampilHapus = clearable && !disabled && nilaiStr !== '';

    return (
        <div ref={rootRef} className={`relative min-w-0 ${className}`}>
            {name && <input type="hidden" name={name} value={nilaiStr} />}
            {leadingIcon}

            <button
                ref={tombolRef}
                id={id}
                type="button"
                role="combobox"
                disabled={disabled}
                onClick={alih}
                onKeyDown={onKeyDown}
                aria-label={ariaLabel}
                aria-expanded={buka}
                aria-haspopup="listbox"
                aria-invalid={ariaInvalid ?? (error ? 'true' : undefined)}
                aria-describedby={ariaDescribedBy}
                className={`flex w-full items-center justify-between gap-2 rounded-xl border bg-slate-50/70 text-left font-medium transition-colors focus:bg-white focus:outline-none focus:ring-[3px] disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500 disabled:opacity-80 ${tinggi} ${
                    punyaIkonKiri ? 'pl-11' : 'pl-3.5'
                } ${tampilHapus ? 'pr-14' : 'pr-9'} ${
                    error
                        ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                        : buka
                        ? 'border-blue-500 bg-white ring-[3px] ring-blue-500/20'
                        : 'border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:ring-blue-500/20'
                } ${terpilih ? 'text-slate-900' : 'text-slate-400'} ${triggerClassName}`}
            >
                <span className="truncate">{terpilih ? terpilih.label : placeholder}</span>
            </button>

            {tampilHapus && (
                <button
                    type="button"
                    onClick={() => onChange?.('')}
                    aria-label="Hapus pilihan"
                    className="absolute right-8 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-md text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
                >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
            )}

            <ChevronDown
                className={`pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition-transform duration-150 ${
                    buka ? 'rotate-180 text-blue-600' : ''
                }`}
                aria-hidden="true"
            />

            {buka && (
                <div
                    className={`absolute left-0 right-0 z-50 min-w-[200px] overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/12 ${
                        bukaAtas ? 'bottom-[calc(100%+6px)]' : 'top-[calc(100%+6px)]'
                    }`}
                >
                    <div className="relative mb-1.5">
                        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                        <input
                            ref={cariRef}
                            type="text"
                            value={cari}
                            onChange={(e) => setCari(e.target.value)}
                            onKeyDown={onKeyDown}
                            placeholder={searchPlaceholder}
                            aria-label="Cari pilihan"
                            autoComplete="off"
                            className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50/80 pl-8 pr-8 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 sm:h-8 sm:text-xs"
                        />
                        {cari && (
                            <button
                                type="button"
                                onClick={() => {
                                    setCari('');
                                    cariRef.current?.focus();
                                }}
                                aria-label="Hapus kata kunci"
                                className="absolute right-1.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded text-slate-400 hover:bg-slate-200/70 hover:text-slate-700"
                            >
                                <X className="h-3 w-3" aria-hidden="true" />
                            </button>
                        )}
                    </div>

                    <ul ref={listRef} role="listbox" className="max-h-56 overflow-y-auto overscroll-contain space-y-0.5 pr-0.5">
                        {hasil.length === 0 ? (
                            <li className="px-3 py-3 text-center text-xs text-slate-400">{emptyText}</li>
                        ) : (
                            hasil.map((o, i) => {
                                const aktif = o.value === nilaiStr;
                                const disorot = i === sorot;
                                return (
                                    <li
                                        key={`${o.value}-${i}`}
                                        role="option"
                                        aria-selected={aktif}
                                        onMouseEnter={() => setSorot(i)}
                                        onMouseDown={(e) => e.preventDefault()}
                                        onClick={() => pilih(o)}
                                        className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs transition-colors sm:py-1.5 ${
                                            aktif
                                                ? 'bg-blue-50 font-semibold text-blue-700'
                                                : disorot
                                                ? 'bg-slate-100 font-medium text-slate-900'
                                                : 'font-medium text-slate-700 hover:bg-slate-50'
                                        }`}
                                    >
                                        <span className="truncate">{o.label}</span>
                                        {aktif && <Check className="h-3.5 w-3.5 shrink-0 text-blue-600" aria-hidden="true" />}
                                    </li>
                                );
                            })
                        )}
                    </ul>
                </div>
            )}
        </div>
    );
}
