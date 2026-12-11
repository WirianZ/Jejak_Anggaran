// Bentuk petak wilayah yang dibuat dari nama/kode dusun, jadi setiap dusun punya "siluet peta" sendiri yang selalu sama.
// Murni hiasan: bukan batas wilayah sebenarnya.

export function hash(teks) {
    let h = 2166136261;
    for (const c of String(teks)) {
        h ^= c.charCodeAt(0);
        h = Math.imul(h, 16777619);
    }
    return h >>> 0;
}

export function acak(benih) {
    let a = benih;
    return () => {
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

// Kurva tertutup yang mulus melewati semua titik (Catmull-Rom diubah ke Bezier).
function jalur(p) {
    const n = p.length;
    const f = (v) => v.toFixed(1);
    let d = `M${f(p[0][0])},${f(p[0][1])}`;
    for (let i = 0; i < n; i++) {
        const p0 = p[(i - 1 + n) % n];
        const p1 = p[i];
        const p2 = p[(i + 1) % n];
        const p3 = p[(i + 2) % n];
        d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)},${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)},${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])},${f(p2[1])}`;
    }
    return `${d}Z`;
}

// Siluet petak tak beraturan di sekitar titik (cx, cy) dengan jari-jari rx dan ry.
export function bentukPetak(kunci, cx, cy, rx, ry, titik = 9) {
    const r = acak(hash(kunci));
    const p = Array.from({ length: titik }, (_, i) => {
        const sudut = (i / titik) * Math.PI * 2 + r() * 0.25;
        const k = 0.62 + r() * 0.38;
        return [cx + Math.cos(sudut) * rx * k, cy + Math.sin(sudut) * ry * k];
    });
    return jalur(p);
}

// Satu lingkar garis kontur yang bergelombang, dipakai berlapis untuk latar halaman.
export function lingkarKontur(benih, cx, cy, radius) {
    const r = acak(benih);
    const f1 = r() * 6;
    const f2 = r() * 6;
    const f3 = r() * 6;
    const p = Array.from({ length: 28 }, (_, i) => {
        const s = (i / 28) * Math.PI * 2;
        const k = 1 + 0.12 * Math.sin(2 * s + f1) + 0.08 * Math.sin(3 * s + f2) + 0.05 * Math.sin(5 * s + f3);
        return [cx + Math.cos(s) * radius * k, cy + Math.sin(s) * radius * k * 0.82];
    });
    return jalur(p);
}
