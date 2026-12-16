import { useEffect, useMemo, useRef, useState } from 'react';
import { router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import useDismiss from '../ui/usedismiss';
import { MENU_PEGAWAI } from '../../features/dashboard-pegawai/menu';

// Kolom "Cari menu..." di header. Ctrl/⌘ + K memfokuskan kolom, panah atas/bawah memilih, Enter membuka.
// Hanya menu yang sudah siap (`siap: true`) yang bisa dicari.
export default function MenuSearch() {
    const [kata, setKata] = useState('');
    const [buka, setBuka] = useState(false);
    const [sorot, setSorot] = useState(0);
    const [mac, setMac] = useState(false);
    const ref = useRef(null);
    const input = useRef(null);
    useDismiss(buka, ref, () => setBuka(false), input);

    useEffect(() => setMac(/Mac|iPhone|iPad/.test(navigator.userAgent)), []);

    useEffect(() => {
        const onKey = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                input.current?.focus();
                setBuka(true);
            }
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, []);

    const hasil = useMemo(() => {
        const k = kata.trim().toLowerCase();
        return MENU_PEGAWAI.filter((m) => m.siap && (!k || m.label.toLowerCase().includes(k) || m.grup.toLowerCase().includes(k)));
    }, [kata]);

    useEffect(() => setSorot(0), [kata]);

    const pergi = (m) => {
        setBuka(false);
        setKata('');
        input.current?.blur();
        router.visit(m.href);
    };

    const onKeyDown = (e) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setBuka(true);
            setSorot((s) => Math.min(s + 1, hasil.length - 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSorot((s) => Math.max(s - 1, 0));
        } else if (e.key === 'Enter' && buka && hasil[sorot]) {
            e.preventDefault();
            pergi(hasil[sorot]);
        }
    };

    return (
        <div ref={ref} className="relative hidden w-full max-w-[16rem] md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-body" aria-hidden="true" />
            <input
                ref={input}
                type="text"
                role="combobox"
                value={kata}
                onChange={(e) => {
                    setKata(e.target.value);
                    setBuka(true);
                }}
                onFocus={() => setBuka(true)}
                onKeyDown={onKeyDown}
                placeholder="Cari menu..."
                aria-label="Cari menu"
                aria-expanded={buka}
                aria-controls="hasil-cari-menu"
                aria-autocomplete="list"
                aria-activedescendant={buka && hasil[sorot] ? `cari-menu-${hasil[sorot].id}` : undefined}
                className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-14 text-[13px] text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/35"
            />
            <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-500" aria-hidden="true">
                {mac ? '⌘ K' : 'Ctrl K'}
            </kbd>

            {buka && (
                <ul id="hasil-cari-menu" role="listbox" aria-label="Hasil pencarian menu" className="absolute left-0 right-0 top-[calc(100%+8px)] z-40 max-h-72 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-1.5 shadow-lg shadow-slate-900/10">
                    {hasil.length ? (
                        hasil.map((m, i) => {
                            const Ikon = m.ikon;
                            return (
                                <li
                                    key={m.id}
                                    id={`cari-menu-${m.id}`}
                                    role="option"
                                    aria-selected={i === sorot}
                                    onMouseEnter={() => setSorot(i)}
                                    onMouseDown={(e) => e.preventDefault()}
                                    onClick={() => pergi(m)}
                                    className={`flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-semibold text-slate-800 transition-colors ${i === sorot ? 'bg-blue-50 text-blue-700' : 'hover:bg-slate-50'}`}
                                >
                                    <Ikon className="h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
                                    <span className="truncate">{m.label}</span>
                                    <span className="ml-auto shrink-0 text-[11px] font-medium text-slate-400">{m.grup}</span>
                                </li>
                            );
                        })
                    ) : (
                        <li className="px-3 py-3 text-[13px] text-slate-500">Menu tidak ditemukan.</li>
                    )}
                </ul>
            )}
        </div>
    );
}