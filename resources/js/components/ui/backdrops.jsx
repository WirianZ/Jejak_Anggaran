/**
 * Backdrop tiap section landing page.
 *
 * Konsep: "peta & dokumen desa". Semua section memakai keluarga warna yang sama
 * (white, surface, soft, primary, navy) tetapi masing-masing punya motif sendiri:
 *
 *   Hero        -> titik-titik (dot grid) + cincin + glow
 *   InfoStrip   -> garis konektor tipis di belakang kartu
 *   Katalog     -> kertas milimeter + segel (cincin putus-putus)
 *   Transparansi-> garis grafik + area chart naik
 *   Radar       -> garis kontur topografi
 *   Integrity   -> arsir diagonal + glow di belakang kartu navy
 *   FAQ         -> pola tanda plus + riak radar
 *   Footer      -> gema kontur (callback ke Radar)
 *
 * Seam warna (ujung bawah section atas = ujung atas section bawah):
 *   Hero        white   -> surface
 *   InfoStrip   surface
 *   Katalog     surface -> white
 *   Transparansi white  -> soft
 *   Radar       soft    -> surface
 *   Integrity   surface
 *   FAQ         surface -> soft
 *   Footer      soft
 *
 * Cara pakai: section harus `relative overflow-hidden`, taruh <XxxBackdrop />
 * sebagai anak pertama, dan bungkus konten dengan elemen `relative`.
 */

const fade = (gradient) => ({ WebkitMaskImage: gradient, maskImage: gradient });

function Layer({ children }) {
    return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {children}
        </div>
    );
}

/* ---------- Pola dasar (SVG, warna lewat currentColor) ---------- */

function Pattern({ id, size, className = '', style, children, transform }) {
    const [w, h] = Array.isArray(size) ? size : [size, size];
    return (
        <svg className={`absolute inset-0 h-full w-full ${className}`} style={style}>
            <defs>
                <pattern id={id} width={w} height={h} patternUnits="userSpaceOnUse" patternTransform={transform}>
                    {children}
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${id})`} />
        </svg>
    );
}

const DotGrid = ({ id, gap = 24, className, style }) => (
    <Pattern id={id} size={gap} className={className} style={style}>
        <circle cx={gap / 2} cy={gap / 2} r="1.1" fill="currentColor" />
    </Pattern>
);

const GraphPaper = ({ id, gap = 44, className, style }) => (
    <Pattern id={id} size={gap} className={className} style={style}>
        <path d={`M${gap} 0H0V${gap}`} fill="none" stroke="currentColor" strokeWidth="1" />
    </Pattern>
);

const Hatch = ({ id, gap = 14, className, style }) => (
    <Pattern id={id} size={gap} className={className} style={style} transform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2={gap} stroke="currentColor" strokeWidth="1" />
    </Pattern>
);

const PlusGrid = ({ id, gap = 36, className, style }) => (
    <Pattern id={id} size={gap} className={className} style={style}>
        <path
            d={`M${gap / 2} ${gap / 2 - 4}v8M${gap / 2 - 4} ${gap / 2}h8`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
        />
    </Pattern>
);

/* ---------- Kontur topografi (dibangkitkan deterministik) ---------- */

function blobPath(cx, cy, r, seed, n = 56) {
    const pts = [];
    for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        const wobble =
            1 +
            0.1 * Math.sin(a * 3 + seed) +
            0.06 * Math.sin(a * 5 - seed * 1.7) +
            0.03 * Math.sin(a * 8 + seed * 0.6);
        pts.push([cx + Math.cos(a) * r * wobble, cy + Math.sin(a) * r * wobble * 0.82]);
    }
    // Catmull-Rom tertutup -> kurva bezier kubik
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < n; i++) {
        const p0 = pts[(i - 1 + n) % n];
        const p1 = pts[i];
        const p2 = pts[(i + 1) % n];
        const p3 = pts[(i + 2) % n];
        const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
        const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
        d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return d + 'Z';
}

function cluster(cx, cy, from, to, step, seed) {
    const paths = [];
    for (let r = from, k = 0; r <= to; r += step, k++) {
        paths.push(blobPath(cx, cy, r, seed + k * 0.22));
    }
    return paths;
}

// Dihitung sekali saat modul dimuat
const CONTOURS_A = cluster(170, 150, 50, 400, 38, 1.3);
const CONTOURS_B = cluster(1050, 650, 40, 360, 38, 4.1);

function Contours({ className = '', only, style }) {
    const groups = only === 'a' ? [CONTOURS_A] : only === 'b' ? [CONTOURS_B] : [CONTOURS_A, CONTOURS_B];
    return (
        <svg
            viewBox="0 0 1200 800"
            preserveAspectRatio="xMidYMid slice"
            className={`absolute inset-0 h-full w-full ${className}`}
            style={style}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
        >
            {groups.flat().map((d, i) => (
                <path key={i} d={d} vectorEffect="non-scaling-stroke" />
            ))}
        </svg>
    );
}

/* ---------- Segel & riak ---------- */

function Seal({ className = '' }) {
    return (
        <svg viewBox="0 0 400 400" className={`absolute ${className}`} fill="none" stroke="currentColor">
            <circle cx="200" cy="200" r="196" strokeWidth="1" strokeDasharray="2 9" strokeLinecap="round" />
            <circle cx="200" cy="200" r="156" strokeWidth="1" />
            <circle cx="200" cy="200" r="112" strokeWidth="1" strokeDasharray="6 6" />
            <circle cx="200" cy="200" r="66" strokeWidth="1" />
        </svg>
    );
}

function Ripples({ className = '' }) {
    return (
        <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice" className={`absolute inset-0 h-full w-full ${className}`} fill="none" stroke="currentColor">
            {[180, 300, 430, 570, 720].map((r) => (
                <circle key={r} cx="600" cy="640" r={r} strokeWidth="1" vectorEffect="non-scaling-stroke" />
            ))}
        </svg>
    );
}

/* =====================================================================
   BACKDROP PER SECTION
   ===================================================================== */

/** Hero: titik-titik di sisi kanan atas, cincin dan glow lembut */
export function HeroBackdrop() {
    return (
        <Layer>
            <div className="absolute -right-32 -top-24 h-[520px] w-[520px] rounded-full bg-soft" />
            <div className="absolute right-[6%] top-[8%] h-[320px] w-[320px] rounded-full bg-primary/25 blur-3xl" />
            <div className="absolute -right-56 -top-48 h-[780px] w-[780px] rounded-full border border-primary/30" />
            <DotGrid
                id="bg-hero-dots"
                className="text-navy/[0.16]"
                style={fade('radial-gradient(ellipse 65% 85% at 88% 18%, #000 0%, transparent 72%)')}
            />
            <div className="absolute -bottom-28 -left-24 h-72 w-72 rounded-full border border-primary/30" />
            <div className="absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full border border-primary/15" />
        </Layer>
    );
}

/** InfoStrip: garis konektor yang "menembus" deretan kartu (kartu harus `relative`) */
export function InfoStripBackdrop() {
    return (
        <Layer>
            <div className="absolute -left-24 top-0 h-56 w-56 rounded-full bg-soft/70 blur-2xl" />
            <div className="absolute -right-24 bottom-0 h-56 w-56 rounded-full bg-soft/70 blur-2xl" />
        </Layer>
    );
}

export function InfoStripConnector() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-primary/60 to-transparent lg:block"
        />
    );
}

/** Katalog: kertas milimeter di tepi + segel putus-putus */
export function CatalogBackdrop() {
    return (
        <Layer>
            <GraphPaper
                id="bg-catalog-grid"
                className="text-navy/[0.07]"
                style={fade('radial-gradient(ellipse 85% 90% at 50% 50%, transparent 38%, #000 100%)')}
            />
            <Seal className="-left-44 top-20 h-[440px] w-[440px] text-primary/55" />
            <Seal className="-right-40 bottom-[-60px] h-[360px] w-[360px] text-primary/40" />
            <div className="absolute -right-32 top-10 h-72 w-72 rounded-full bg-soft/80 blur-2xl" />
        </Layer>
    );
}

/** Transparansi: garis grafik putus-putus + area chart naik di bagian bawah */
export function TransparencyBackdrop() {
    return (
        <Layer>
            <Pattern
                id="bg-trans-lines"
                size={[120, 72]}
                className="text-navy/[0.10]"
                style={fade('linear-gradient(to bottom, #000 0%, transparent 65%)')}
            >
                <line x1="0" y1="71.5" x2="120" y2="71.5" stroke="currentColor" strokeWidth="1" strokeDasharray="4 7" />
            </Pattern>

            <svg
                viewBox="0 0 1440 400"
                preserveAspectRatio="none"
                className="absolute inset-x-0 bottom-0 h-[46%] w-full text-primary"
            >
                <defs>
                    <linearGradient id="bg-trans-area" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="currentColor" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                    </linearGradient>
                </defs>
                <path
                    d="M0 300C160 262 240 322 380 252S620 182 760 212S1040 122 1200 142S1380 82 1440 60V400H0Z"
                    fill="url(#bg-trans-area)"
                />
                <path
                    d="M0 300C160 262 240 322 380 252S620 182 760 212S1040 122 1200 142S1380 82 1440 60"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.55"
                    strokeWidth="1.5"
                    vectorEffect="non-scaling-stroke"
                />
            </svg>

            <div className="absolute -right-32 top-8 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-soft blur-2xl" />
        </Layer>
    );
}

/** Radar: kontur topografi (tema peta) */
export function RadarBackdrop() {
    return (
        <Layer>
            <Contours
                className="text-primary/45"
                style={fade('radial-gradient(ellipse 100% 100% at 50% 50%, #000 30%, rgba(0,0,0,0.35) 100%)')}
            />
            <div className="absolute -left-24 bottom-10 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-white/70 blur-3xl" />
        </Layer>
    );
}

/** Integrity: arsir diagonal + glow di belakang kartu navy */
export function IntegrityBackdrop() {
    return (
        <Layer>
            <Hatch
                id="bg-integrity-hatch"
                className="text-navy/[0.07]"
                style={fade('radial-gradient(ellipse 85% 110% at 50% 45%, transparent 28%, #000 100%)')}
            />
            <div className="absolute left-1/2 top-[58%] h-[420px] w-[860px] max-w-full -translate-x-1/2 rounded-full bg-primary/30 blur-3xl" />
        </Layer>
    );
}

/** FAQ: tanda plus di tepi + riak radar dari bawah */
export function FaqBackdrop() {
    return (
        <Layer>
            <PlusGrid
                id="bg-faq-plus"
                className="text-navy/[0.12]"
                style={fade('radial-gradient(ellipse 80% 90% at 50% 40%, transparent 30%, #000 100%)')}
            />
            <Ripples className="text-primary/45" />
            <div className="absolute -left-24 top-24 h-64 w-64 rounded-full bg-soft blur-2xl" />
        </Layer>
    );
}

/** Footer: gema kontur dari section Radar */
export function FooterBackdrop() {
    return (
        <Layer>
            <Contours
                only="b"
                className="text-primary/40"
                style={fade('linear-gradient(to top, #000 0%, transparent 80%)')}
            />
        </Layer>
    );
}
