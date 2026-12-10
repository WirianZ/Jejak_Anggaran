// Latar khusus halaman Master Jenis Surat: kertas kerja berbintik dengan segel desa yang samar.
// Dipasang lewat prop `latar` pada EmployeeLayout. Murni hiasan, jadi disembunyikan dari pembaca layar.

const bintang = (cx, cy, luar, dalam) =>
    Array.from({ length: 10 }, (_, i) => {
        const r = i % 2 === 0 ? luar : dalam;
        const sudut = (Math.PI / 5) * i - Math.PI / 2;
        return `${(cx + r * Math.cos(sudut)).toFixed(2)},${(cy + r * Math.sin(sudut)).toFixed(2)}`;
    }).join(' ');

export function Segel({ className = '' }) {
    return (
        <svg viewBox="0 0 200 200" className={className} fill="none" stroke="currentColor">
            <defs>
                <path id="segel-lingkar" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
            </defs>
            <circle cx="100" cy="100" r="97" strokeWidth="2.5" />
            <circle cx="100" cy="100" r="91" strokeWidth="0.8" />
            <circle cx="100" cy="100" r="57" strokeWidth="1" />
            <circle cx="100" cy="100" r="53" strokeWidth="0.6" strokeDasharray="1.5 3" />
            <text fill="currentColor" stroke="none" fontSize="11" fontWeight="800" letterSpacing="2.4">
                <textPath href="#segel-lingkar" textLength="452" lengthAdjust="spacing">
                    PEMERINTAH DESA ✦ LAYANAN SURAT WARGA ✦
                </textPath>
            </text>
            <polygon points={bintang(100, 101, 30, 12.5)} fill="currentColor" stroke="none" />
        </svg>
    );
}

export default function LatarArsip() {
    return (
        <div aria-hidden="true" className="latar-arsip pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <Segel className="absolute -right-28 top-28 h-[30rem] w-[30rem] -rotate-12 text-primary-dark opacity-[0.10] sm:-right-16 sm:h-[38rem] sm:w-[38rem]" />
        </div>
    );
}
