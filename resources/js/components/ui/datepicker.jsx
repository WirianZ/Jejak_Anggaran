import { useEffect, useRef, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';
import useDismiss from './usedismiss';

const BULAN_PENDEK = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const BULAN_PANJANG = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];
const HARI = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

function parseIso(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
    const [y, m, d] = iso.split('-').map(Number);
    return { y, m, d };
}

function keIso(y, m, d) {
    return `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

function hariIniIso() {
    const now = new Date();
    return keIso(now.getFullYear(), now.getMonth() + 1, now.getDate());
}

function formatTampil(iso) {
    const p = parseIso(iso);
    if (!p) return '';
    return `${p.d} ${BULAN_PENDEK[p.m - 1]} ${p.y}`;
}

function bulanAwal(value, min, max) {
    const pilih = parseIso(value);
    if (pilih) return { y: pilih.y, m: pilih.m };
    const hoy = hariIniIso();
    if (max && hoy > max) {
        const p = parseIso(max);
        if (p) return { y: p.y, m: p.m };
    }
    if (min && hoy < min) {
        const p = parseIso(min);
        if (p) return { y: p.y, m: p.m };
    }
    const now = new Date();
    return { y: now.getFullYear(), m: now.getMonth() + 1 };
}

// DatePicker kustom ringan tanpa pustaka eksternal.
// Menerima dan mengembalikan string tanggal ISO 'YYYY-MM-DD' (atau '' bila dikosongkan).
export default function DatePicker({
    id,
    value = '',
    onChange,
    placeholder = 'Pilih tanggal',
    label = 'Pilih tanggal',
    min = '',
    max = '',
    disabled = false,
    align = 'left',
    className = '',
}) {
    const [buka, setBuka] = useState(false);
    const [tampilan, setTampilan] = useState(() => bulanAwal(value, min, max));
    const rootRef = useRef(null);
    const tombolRef = useRef(null);

    useDismiss(buka, rootRef, () => setBuka(false), tombolRef);

    useEffect(() => {
        if (disabled && buka) setBuka(false);
    }, [disabled, buka]);

    const alihBuka = () => {
        if (disabled) return;
        if (!buka) setTampilan(bulanAwal(value, min, max));
        setBuka((v) => !v);
    };

    const geserBulan = (arah) => {
        setTampilan(({ y, m }) => {
            const baru = m + arah;
            if (baru < 1) return { y: y - 1, m: 12 };
            if (baru > 12) return { y: y + 1, m: 1 };
            return { y, m: baru };
        });
    };

    const pilih = (iso) => {
        if ((min && iso < min) || (max && iso > max)) return;
        onChange(iso);
        setBuka(false);
        tombolRef.current?.focus();
    };

    const hariIni = hariIniIso();
    const hariIniNonaktif = (min && hariIni < min) || (max && hariIni > max);
    const awalKosong = (new Date(tampilan.y, tampilan.m - 1, 1).getDay() + 6) % 7;
    const jumlahHari = new Date(tampilan.y, tampilan.m, 0).getDate();

    const sel = [];
    for (let i = 0; i < awalKosong; i++) sel.push(null);
    for (let d = 1; d <= jumlahHari; d++) sel.push(d);

    const teksTampil = formatTampil(value);

    return (
        <div ref={rootRef} className={`relative min-w-0 ${className}`}>
            <Calendar
                className={`pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${
                    disabled ? 'text-slate-300' : teksTampil ? 'text-blue-600' : 'text-slate-400'
                }`}
                aria-hidden="true"
            />
            <button
                ref={tombolRef}
                id={id}
                type="button"
                disabled={disabled}
                onClick={alihBuka}
                aria-label={label}
                aria-expanded={buka}
                aria-haspopup="dialog"
                className={`flex h-11 w-full items-center rounded-xl border bg-slate-50/70 pl-9 text-left text-base font-medium transition-colors focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400 disabled:opacity-70 sm:h-10 sm:text-sm ${
                    teksTampil ? 'pr-9 text-slate-900' : 'pr-3 text-slate-400'
                } ${
                    buka
                        ? 'border-blue-500 bg-white ring-[3px] ring-blue-500/20'
                        : 'border-slate-200 hover:border-slate-300'
                }`}
            >
                <span className="truncate">{teksTampil || placeholder}</span>
            </button>

            {teksTampil && !disabled && (
                <button
                    type="button"
                    onClick={() => onChange('')}
                    aria-label={`Hapus ${label.toLowerCase()}`}
                    className="absolute right-1.5 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
                >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
            )}

            {buka && (
                <>
                    {/* Latar redup hanya di mobile agar popover terpusat tidak terpotong tepi layar */}
                    <div
                        className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-[1px] sm:hidden"
                        onClick={() => setBuka(false)}
                        aria-hidden="true"
                    />
                    <div
                        role="dialog"
                        aria-label={`Kalender ${label}`}
                        className={`fixed inset-x-4 top-1/2 z-50 mx-auto w-[min(296px,calc(100vw-2rem))] -translate-y-1/2 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xl shadow-slate-900/15 sm:absolute sm:inset-x-auto sm:top-[calc(100%+6px)] sm:mx-0 sm:w-[280px] sm:translate-y-0 ${
                            align === 'right' ? 'sm:right-0' : 'sm:left-0'
                        }`}
                    >
                        <div className="flex items-center justify-between gap-2 pb-2.5">
                            <button
                                type="button"
                                onClick={() => geserBulan(-1)}
                                aria-label="Bulan sebelumnya"
                                className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30"
                            >
                                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <p className="text-sm font-bold text-slate-900">
                                {BULAN_PANJANG[tampilan.m - 1]} {tampilan.y}
                            </p>
                            <button
                                type="button"
                                onClick={() => geserBulan(1)}
                                aria-label="Bulan berikutnya"
                                className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30"
                            >
                                <ChevronRight className="h-4 w-4" aria-hidden="true" />
                            </button>
                        </div>

                        <div className="grid grid-cols-7 gap-0.5 pb-1 text-center text-[11px] font-bold text-slate-400">
                            {HARI.map((h) => (
                                <span key={h} className="py-1">{h}</span>
                            ))}
                        </div>

                        <div className="grid grid-cols-7 gap-0.5">
                            {sel.map((d, i) => {
                                if (!d) return <span key={`k${i}`} aria-hidden="true" />;
                                const iso = keIso(tampilan.y, tampilan.m, d);
                                const terpilih = iso === value;
                                const sekarang = iso === hariIni;
                                const nonaktif = (min && iso < min) || (max && iso > max);

                                return (
                                    <button
                                        key={iso}
                                        type="button"
                                        disabled={nonaktif}
                                        onClick={() => pilih(iso)}
                                        aria-label={formatTampil(iso)}
                                        aria-pressed={terpilih}
                                        className={`grid h-9 w-full place-items-center rounded-lg text-xs tabular-nums transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 sm:h-8 ${
                                            terpilih
                                                ? 'bg-blue-600 font-bold text-white shadow-xs shadow-blue-600/25'
                                                : nonaktif
                                                ? 'cursor-not-allowed text-slate-300'
                                                : sekarang
                                                ? 'border border-blue-200 bg-blue-50/80 font-bold text-blue-700 hover:bg-blue-100'
                                                : 'font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                                        }`}
                                    >
                                        {d}
                                    </button>
                                );
                            })}
                        </div>

                        <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
                            <button
                                type="button"
                                disabled={hariIniNonaktif}
                                onClick={() => pilih(hariIni)}
                                className="rounded-lg px-2.5 py-1 text-xs font-semibold text-blue-600 transition-colors hover:bg-blue-50 disabled:cursor-not-allowed disabled:text-slate-300 disabled:hover:bg-transparent"
                            >
                                Hari ini
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    onChange('');
                                    setBuka(false);
                                }}
                                disabled={!value}
                                className="rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 disabled:cursor-not-allowed disabled:text-slate-300 disabled:hover:bg-transparent"
                            >
                                Hapus
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
