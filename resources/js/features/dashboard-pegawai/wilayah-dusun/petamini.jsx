import { bentukPetak } from './bentuk';

// Siluet peta kecil untuk satu dusun: petak berkontur dengan pin di tengah.
// Hijau kebiruan bila sudah punya kepala dusun, jingga putus-putus bila belum.
export default function PetaMini({ dusun, className = '' }) {
    const ada = Boolean(dusun.kepala);
    const warna = ada ? '#2563EB' : '#D97706';
    const d = bentukPetak(dusun.kode ?? dusun.nama, 60, 45, 46, 32);

    return (
        <svg viewBox="0 0 120 90" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
            <g stroke="#2563EB" strokeOpacity="0.09" strokeWidth="0.6">
                {[20, 40, 60, 80, 100].map((x) => <line key={x} x1={x} y1="0" x2={x} y2="90" />)}
                {[22, 45, 67].map((y) => <line key={y} x1="0" y1={y} x2="120" y2={y} />)}
            </g>
            <path d={d} fill={warna} fillOpacity="0.16" stroke={warna} strokeWidth="1.5" strokeDasharray={ada ? undefined : '4 3'} />
            {[0.74, 0.5, 0.26].map((s) => (
                <path key={s} d={d} transform={`translate(60 45) scale(${s}) translate(-60 -45)`} fill="none" stroke={warna} strokeOpacity="0.4" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
            ))}
            <g transform="translate(60 45)">
                <circle r="8" fill={warna} fillOpacity="0.18" />
                <circle r="3.4" fill={warna} />
                <circle r="1.2" fill="#fff" />
            </g>
        </svg>
    );
}
