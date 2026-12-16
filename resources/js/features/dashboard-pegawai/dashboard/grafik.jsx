import { useEffect, useId, useState } from 'react';

// Grafik ringan tanpa pustaka tambahan: sparkline, cincin persentase, grafik tren, donat status, dan batang per jenis.
// Semua digambar dengan SVG dan HTML biasa, dan setiap grafik punya teks alternatif untuk pembaca layar.

const pendek = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
const angka = (n) => Number(n).toLocaleString('id-ID');

// Kurva mulus melewati semua titik; nilai y dibatasi supaya tidak melorot di bawah garis dasar.
function kurva(p, dasar) {
    if (p.length < 2) return '';
    const f = (v) => v.toFixed(1);
    const bawah = (y) => Math.min(y, dasar);
    let d = `M${f(p[0][0])},${f(p[0][1])}`;
    for (let i = 0; i < p.length - 1; i++) {
        const p0 = p[i - 1] ?? p[i];
        const p1 = p[i];
        const p2 = p[i + 1];
        const p3 = p[i + 2] ?? p2;
        d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)},${f(bawah(p1[1] + (p2[1] - p0[1]) / 6))} ${f(p2[0] - (p3[0] - p1[0]) / 6)},${f(bawah(p2[1] - (p3[1] - p1[1]) / 6))} ${f(p2[0])},${f(p2[1])}`;
    }
    return d;
}

// Garis kecil dengan area berwarna di bawahnya, untuk di dalam kartu statistik.
export function Sparkline({ nilai, warna = '#2563EB', className = '' }) {
    const id = useId();
    const W = 120;
    const H = 36;
    const maks = Math.max(1, ...nilai);
    const p = nilai.map((v, i) => [(i * W) / Math.max(nilai.length - 1, 1), H - 3 - (v / maks) * (H - 8)]);
    const garis = kurva(p, H - 1);
    return (
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className={className} aria-hidden="true">
            <defs>
                <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={warna} stopOpacity="0.22" />
                    <stop offset="100%" stopColor={warna} stopOpacity="0.01" />
                </linearGradient>
            </defs>
            {p.length > 1 && <path d={`${garis}L${W},${H}L0,${H}Z`} fill={`url(#${id})`} />}
            {p.length > 1 && <path d={garis} fill="none" stroke={warna} strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />}
        </svg>
    );
}

// Cincin persentase yang terisi pelan saat tampil. `children` diletakkan di tengah.
export function Cincin({ persen, warna, trek = '#E2E8F0', ukuran = 88, tebal = 10, children }) {
    const r = 50 - tebal / 2;
    const k = 2 * Math.PI * r;
    const [isi, setIsi] = useState(0);
    useEffect(() => {
        const t = requestAnimationFrame(() => setIsi(Math.max(0, Math.min(100, persen))));
        return () => cancelAnimationFrame(t);
    }, [persen]);
    return (
        <div className="relative shrink-0" style={{ width: ukuran, height: ukuran }}>
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
                <circle cx="50" cy="50" r={r} fill="none" stroke={trek} strokeWidth={tebal} />
                <circle
                    cx="50" cy="50" r={r} fill="none" stroke={warna} strokeWidth={tebal} strokeLinecap="round"
                    strokeDasharray={`${(isi / 100) * k} ${k}`}
                    className="transition-[stroke-dasharray] duration-1000 ease-out motion-reduce:transition-none"
                />
            </svg>
            <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
        </div>
    );
}

// Tren pengajuan masuk per hari. Gerakkan penunjuk di atas grafik untuk melihat angka tiap hari.
export function GrafikTren({ tren }) {
    const id = useId();
    const [sorot, setSorot] = useState(null);
    const W = 640;
    const H = 220;
    const kiri = 6;
    const kanan = 10;
    const atas = 18;
    const dasar = H - 8;

    const n = tren.length;
    const maks = Math.max(4, ...tren.map((t) => t.jumlah));
    const yMaks = Math.ceil(maks / 4) * 4;
    const x = (i) => kiri + (i * (W - kiri - kanan)) / Math.max(n - 1, 1);
    const y = (v) => atas + (1 - v / yMaks) * (dasar - atas);
    const p = tren.map((t, i) => [x(i), y(t.jumlah)]);
    const garis = kurva(p, dasar);

    const total = tren.reduce((a, t) => a + t.jumlah, 0);
    const rata = n ? total / n : 0;
    const puncak = tren.reduce((a, t) => (t.jumlah > (a?.jumlah ?? -1) ? t : a), null);

    const gerak = (e) => {
        if (n < 2) return;
        const r = e.currentTarget.getBoundingClientRect();
        const px = ((e.clientX - r.left) / r.width) * W;
        const i = Math.round(((px - kiri) / (W - kiri - kanan)) * (n - 1));
        setSorot(Math.max(0, Math.min(n - 1, i)));
    };
    const s = sorot === null ? null : tren[sorot];
    const kiriPersen = s ? Math.max(14, Math.min(86, (x(sorot) / W) * 100)) : 0;

    return (
        <div>
            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2 sm:min-w-[110px]">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total {n} hari</p>
                    <p className="mt-0.5 text-lg font-extrabold leading-tight text-slate-900 tabular-nums">{angka(total)}</p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2 sm:min-w-[110px]">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Rata-rata / hari</p>
                    <p className="mt-0.5 text-lg font-extrabold leading-tight text-slate-900 tabular-nums">{rata.toLocaleString('id-ID', { maximumFractionDigits: 1 })}</p>
                </div>
                {puncak && puncak.jumlah > 0 && (
                    <div className="col-span-2 rounded-xl border border-blue-100 bg-blue-50/50 px-3 py-2 sm:col-span-1 sm:min-w-[130px]">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600/80">Puncak</p>
                        <p className="mt-0.5 text-lg font-extrabold leading-tight text-blue-700 tabular-nums">
                            {puncak.jumlah} <span className="text-[11px] font-medium text-blue-600/80">pada {pendek(puncak.tanggal)}</span>
                        </p>
                    </div>
                )}
            </div>

            <div className="relative mt-4 aspect-[640/220] w-full touch-pan-y" onPointerMove={gerak} onPointerDown={gerak} onPointerLeave={() => setSorot(null)}>
                <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full" role="img" aria-label={`Grafik pengajuan masuk per hari selama ${n} hari terakhir. Total ${total}, puncak ${puncak?.jumlah ?? 0}.`}>
                    <defs>
                        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.18" />
                            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.01" />
                        </linearGradient>
                    </defs>
                    {[0, 1, 2, 3, 4].map((i) => {
                        const gy = atas + (i / 4) * (dasar - atas);
                        return <line key={i} x1="0" x2={W} y1={gy} y2={gy} stroke="#E2E8F0" strokeOpacity={i === 4 ? 1 : 0.85} strokeDasharray={i === 4 ? undefined : '3 5'} vectorEffect="non-scaling-stroke" />;
                    })}
                    {n > 1 && <path d={`${garis}L${x(n - 1)},${dasar}L${x(0)},${dasar}Z`} fill={`url(#${id})`} />}
                    {n > 1 && <path d={garis} fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />}
                    {s && <line x1={x(sorot)} x2={x(sorot)} y1={atas - 6} y2={dasar} stroke="#2563EB" strokeOpacity="0.4" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />}
                </svg>

                {[0, 1, 2, 3, 4].map((i) => (
                    <span key={i} className="pointer-events-none absolute left-1 -translate-y-full pb-0.5 text-[11px] font-medium text-[#94A3B8]" style={{ top: `${((atas + (i / 4) * (dasar - atas)) / H) * 100}%` }}>
                        {yMaks - (i * yMaks) / 4}
                    </span>
                ))}

                {s && (
                    <>
                        <span className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-blue-600 shadow" style={{ left: `${(x(sorot) / W) * 100}%`, top: `${(y(s.jumlah) / H) * 100}%` }} />
                        <div className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-white shadow-lg" style={{ left: `${kiriPersen}%` }}>
                            {pendek(s.tanggal)} · {s.jumlah} pengajuan
                        </div>
                    </>
                )}
            </div>

            <div className="relative mt-1 h-5" aria-hidden="true">
                {tren.map((t, i) => (
                    <span key={t.tanggal} className={`absolute -translate-x-1/2 whitespace-nowrap text-[11px] text-slate-500 ${i % 4 === 0 ? '' : i % 2 === 0 ? 'hidden sm:block' : 'hidden'}`} style={{ left: `${(x(i) / W) * 100}%` }}>
                        {pendek(t.tanggal)}
                    </span>
                ))}
            </div>

            <table className="sr-only">
                <caption>Pengajuan masuk per hari</caption>
                <thead><tr><th scope="col">Tanggal</th><th scope="col">Jumlah</th></tr></thead>
                <tbody>{tren.map((t) => <tr key={t.tanggal}><td>{pendek(t.tanggal)}</td><td>{t.jumlah}</td></tr>)}</tbody>
            </table>
        </div>
    );
}

export const WARNA_STATUS = [
    { kunci: 'menunggu', label: 'Menunggu verifikasi', warna: '#F59E0B' },
    { kunci: 'diverifikasi', label: 'Terverifikasi', warna: '#2563EB' },
    { kunci: 'ttd', label: 'Menunggu TTD', warna: '#6366F1' },
    { kunci: 'selesai', label: 'Terbit', warna: '#10B981' },
    { kunci: 'perbaikan', label: 'Perlu perbaikan', warna: '#F97316' },
    { kunci: 'ditolak', label: 'Ditolak', warna: '#E11D48' },
];

// Donat komposisi status pengajuan. Arahkan penunjuk ke salah satu keterangan untuk menyorot potongannya.
export function DonatStatus({ statistik }) {
    const [sorot, setSorot] = useState(null);
    const data = WARNA_STATUS.map((s) => ({ ...s, nilai: statistik[s.kunci] ?? 0 }));
    const total = data.reduce((a, d) => a + d.nilai, 0);
    const R = 38;
    const K = 2 * Math.PI * R;
    const ada = data.filter((d) => d.nilai > 0).length;
    const celah = ada > 1 ? 2.2 : 0;

    let awal = 0;
    const potong = data.map((d) => {
        const panjang = total ? (d.nilai / total) * K : 0;
        const hasil = { ...d, panjang, awal };
        awal += panjang;
        return hasil;
    });

    return (
        <div className="flex flex-col items-center gap-5 sm:flex-row xl:flex-col 2xl:flex-row">
            <div className="relative h-36 w-36 shrink-0 sm:h-40 sm:w-40" role="img" aria-label={`Komposisi status dari ${total} pengajuan`}>
                <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                    <circle cx="50" cy="50" r={R} fill="none" stroke="#F1F5F9" strokeWidth="12" />
                    {potong.filter((d) => d.panjang > 0).map((d) => (
                        <circle
                            key={d.kunci} cx="50" cy="50" r={R} fill="none" stroke={d.warna} strokeWidth={sorot === d.kunci ? 15 : 12}
                            strokeDasharray={`${Math.max(d.panjang - celah, 0.5)} ${K}`} strokeDashoffset={-d.awal}
                            opacity={sorot && sorot !== d.kunci ? 0.3 : 1}
                            className="transition-all duration-300"
                        />
                    ))}
                </svg>
                <div className="absolute inset-0 grid place-items-center text-center">
                    <div>
                        <p className="text-3xl font-extrabold leading-none text-slate-900 tabular-nums">{angka(total)}</p>
                        <p className="mt-1 text-xs font-medium text-slate-500">pengajuan</p>
                    </div>
                </div>
            </div>
            <ul className="w-full min-w-0 flex-1 space-y-1">
                {data.map((d) => (
                    <li key={d.kunci} onMouseEnter={() => setSorot(d.kunci)} onMouseLeave={() => setSorot(null)} className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[13px] transition-colors hover:bg-slate-50">
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: d.warna }} aria-hidden="true" />
                        <span className="flex-1 truncate text-slate-600">{d.label}</span>
                        <span className="font-bold text-slate-900 tabular-nums">{angka(d.nilai)}</span>
                        <span className="w-9 text-right text-xs text-slate-400 tabular-nums">{total ? Math.round((d.nilai / total) * 100) : 0}%</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

const WARNA_JENIS = ['#2563EB', '#3B82F6', '#60A5FA', '#93C5FD', '#CBD5E1'];

// Jenis surat yang paling sering diajukan, sebagai batang mendatar.
export function BatangJenis({ perJenis }) {
    const maks = Math.max(1, ...perJenis.map((j) => j.jumlah));
    if (perJenis.length === 0) return <p className="py-8 text-center text-sm text-slate-500">Belum ada pengajuan untuk dibandingkan.</p>;
    return (
        <ol className="space-y-4">
            {perJenis.map((j, i) => (
                <li key={`${j.nama}-${i}`}>
                    <div className="flex items-center gap-2.5 text-sm">
                        <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-lg text-[11px] font-bold tabular-nums ${i === 0 ? 'bg-blue-600 text-white' : 'border border-slate-200 bg-slate-50 text-slate-600'}`}>{i + 1}</span>
                        <span className="min-w-0 flex-1 truncate text-[13px] font-semibold text-slate-800">{j.nama}</span>
                        <span className="text-xs font-bold text-slate-800 tabular-nums">{angka(j.jumlah)} <span className="font-normal text-slate-400">berkas</span></span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                        <div className="bar-tumbuh h-full rounded-full" style={{ width: `${(j.jumlah / maks) * 100}%`, background: WARNA_JENIS[i % WARNA_JENIS.length], '--d': `${i * 90}ms` }} />
                    </div>
                </li>
            ))}
        </ol>
    );
}
