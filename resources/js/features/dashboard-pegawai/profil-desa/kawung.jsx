import { useId } from 'react';

// Motif kawung (empat kelopak lonjong mengitari satu titik), dasar batik klasik Jawa.
// Warna mengikuti `currentColor`, jadi atur lewat kelas text-* dan opacity pada className.

export function PolaKawung({ className = '', ukuran = 44 }) {
    const id = useId();
    const t = ukuran;
    const m = t / 2;
    return (
        <svg className={className} aria-hidden="true">
            <defs>
                <pattern id={id} width={t} height={t} patternUnits="userSpaceOnUse">
                    <g fill="none" stroke="currentColor" strokeWidth="1">
                        <ellipse cx={m} cy={m * 0.5} rx={m * 0.23} ry={m * 0.42} />
                        <ellipse cx={m} cy={m * 1.5} rx={m * 0.23} ry={m * 0.42} />
                        <ellipse cx={m * 0.5} cy={m} rx={m * 0.42} ry={m * 0.23} />
                        <ellipse cx={m * 1.5} cy={m} rx={m * 0.42} ry={m * 0.23} />
                    </g>
                    <circle cx={m} cy={m} r="1.6" fill="currentColor" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${id})`} />
        </svg>
    );
}

// Satu bunga kawung besar, dipakai sebagai hiasan sudut.
export function BungaKawung({ className = '' }) {
    return (
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" className={className} aria-hidden="true">
            <ellipse cx="50" cy="26" rx="11" ry="22" strokeWidth="1.6" />
            <ellipse cx="50" cy="74" rx="11" ry="22" strokeWidth="1.6" />
            <ellipse cx="26" cy="50" rx="22" ry="11" strokeWidth="1.6" />
            <ellipse cx="74" cy="50" rx="22" ry="11" strokeWidth="1.6" />
            <ellipse cx="50" cy="26" rx="5" ry="12" strokeWidth="1" />
            <ellipse cx="50" cy="74" rx="5" ry="12" strokeWidth="1" />
            <ellipse cx="26" cy="50" rx="12" ry="5" strokeWidth="1" />
            <ellipse cx="74" cy="50" rx="12" ry="5" strokeWidth="1" />
            <circle cx="50" cy="50" r="3.5" fill="currentColor" />
        </svg>
    );
}
