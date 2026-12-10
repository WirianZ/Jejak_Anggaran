// Siluet gapura candi bentar (gerbang terbelah) yang khas pintu masuk desa di Jawa dan Bali.
export default function Gapura({ className = '' }) {
    const kiri = '10,130 10,112 24,112 24,96 38,96 38,78 52,78 52,60 66,60 66,42 80,42 80,24 94,24 94,130';
    const kanan = '210,130 210,112 196,112 196,96 182,96 182,78 168,78 168,60 154,60 154,42 140,42 140,24 126,24 126,130';
    return (
        <svg viewBox="0 0 220 140" className={className} aria-hidden="true">
            <g fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" strokeLinejoin="round">
                <polygon points={kiri} />
                <polygon points={kanan} />
            </g>
            <g stroke="currentColor" strokeOpacity="0.3" strokeWidth="1">
                {[112, 96, 78, 60, 42].map((y) => <line key={y} x1={y === 112 ? 24 : 24 + (112 - y) * 0.8} y1={y + 14} x2="94" y2={y + 14} />)}
                {[112, 96, 78, 60, 42].map((y) => <line key={`k${y}`} x1="196" y1={y + 14} x2="126" y2={y + 14} />)}
            </g>
            <circle cx="110" cy="46" r="11" fill="none" stroke="#F5D58A" strokeWidth="1.6" />
            <g stroke="#F5D58A" strokeWidth="1.4" strokeLinecap="round">
                {Array.from({ length: 8 }, (_, i) => {
                    const a = (i / 8) * Math.PI * 2;
                    return <line key={i} x1={110 + Math.cos(a) * 14} y1={46 + Math.sin(a) * 14} x2={110 + Math.cos(a) * 19} y2={46 + Math.sin(a) * 19} />;
                })}
            </g>
            <line x1="0" y1="130" x2="220" y2="130" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" />
        </svg>
    );
}
