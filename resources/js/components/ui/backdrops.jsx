/**
 * Backdrop lembut tiap section landing page.
 * Menjaga tampilan tetap bersih, lapang, dan soft (selaras dengan referensi website-desa).
 * Semua nama export dipertahankan agar tidak mengubah import di section mana pun.
 */

function Layer({ children }) {
    return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {children}
        </div>
    );
}

/** Hero: sapuan biru lembut di kanan atas */
export function HeroBackdrop() {
    return (
        <Layer>
            <div className="absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full bg-blue-100/60 blur-3xl" />
            <div className="absolute -bottom-32 -left-24 h-[340px] w-[340px] rounded-full bg-slate-200/45 blur-3xl" />
        </Layer>
    );
}

/** InfoStrip: bersih tanpa ornamen berat */
export function InfoStripBackdrop() {
    return null;
}

export function InfoStripConnector() {
    return null;
}

/** Katalog: sapuan sangat halus di tepi */
export function CatalogBackdrop() {
    return (
        <Layer>
            <div className="absolute -right-28 top-8 h-72 w-72 rounded-full bg-blue-50/80 blur-3xl" />
        </Layer>
    );
}

/** Transparansi: sapuan lembut agar grafik & angka tetap fokus */
export function TransparencyBackdrop() {
    return (
        <Layer>
            <div className="absolute -left-28 top-12 h-72 w-72 rounded-full bg-blue-50/75 blur-3xl" />
            <div className="absolute -right-24 bottom-8 h-64 w-64 rounded-full bg-slate-100/80 blur-3xl" />
        </Layer>
    );
}

/** Radar: sapuan sangat lembut agar peta tetap dominan */
export function RadarBackdrop() {
    return (
        <Layer>
            <div className="absolute -left-24 bottom-8 h-72 w-72 rounded-full bg-blue-50/75 blur-3xl" />
        </Layer>
    );
}

/** Integrity: glow lembut di belakang kartu gelap */
export function IntegrityBackdrop() {
    return (
        <Layer>
            <div className="absolute left-1/2 top-1/2 h-[320px] w-[760px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-50/70 blur-3xl" />
        </Layer>
    );
}

/** FAQ: sapuan halus */
export function FaqBackdrop() {
    return (
        <Layer>
            <div className="absolute -left-24 top-20 h-64 w-64 rounded-full bg-blue-50/70 blur-3xl" />
        </Layer>
    );
}

/** Footer: bersih polos */
export function FooterBackdrop() {
    return null;
}
