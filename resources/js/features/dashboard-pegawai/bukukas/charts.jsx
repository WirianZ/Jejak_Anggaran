import { useState } from 'react';
import { persen, rupiah, rupiahRingkas } from '../shared/bukukasformat';

// Grafik ringan berbasis SVG (tanpa library). Setiap grafik punya label, tooltip (hover/fokus),
// dan tabel data tersembunyi untuk pembaca layar.

const LANGKAH = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
function batasAtas(maks) {
    if (maks <= 0) return 4;
    const p = 10 ** Math.floor(Math.log10(maks));
    return (LANGKAH.find((l) => l * p >= maks) ?? 10) * p;
}

export const WARNA_MASUK = '#2563EB';
export const WARNA_KELUAR = '#EA580C';

export function ProgressBar({ nilai, warna = '#2563EB', melebihi = false, label }) {
    const lebar = Math.max(0, Math.min(nilai, 100));
    return (
        <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(lebar)} className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${lebar}%`, background: melebihi ? '#E11D48' : warna }} />
        </div>
    );
}

// Batang berpasangan per kategori (mis. pemasukan vs pengeluaran per bulan).
export function GroupedBars({ data, namaA = 'Pemasukan', namaB = 'Pengeluaran', warnaA = WARNA_MASUK, warnaB = WARNA_KELUAR, judul }) {
    const [aktif, setAktif] = useState(null);
    const dua = Boolean(namaB); // tanpa namaB: batang tunggal
    const W = 680, H = 205, kiri = 68, bawah = 28, atas = 12, kanan = 12;
    const maks = batasAtas(Math.max(0, ...data.flatMap((d) => (dua ? [d.a, d.b] : [d.a]))));
    const tinggi = H - atas - bawah;
    const y = (v) => atas + tinggi - (v / maks) * tinggi;
    const lebarGrup = (W - kiri - kanan) / Math.max(data.length, 1);
    const lebarBatang = Math.min(20, lebarGrup / 3);
    const ticks = [0, 1, 2, 3, 4].map((i) => (maks / 4) * i);
    const d = aktif != null ? data[aktif] : null;

    return (
        <figure className="relative">
            <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={judul} className="h-auto max-h-[260px] w-full">
                {ticks.map((v) => (
                    <g key={v}>
                        <line x1={kiri} x2={W - kanan} y1={y(v)} y2={y(v)} stroke="#E2E8F0" strokeWidth="1" strokeDasharray={v === 0 ? undefined : '3 4'} />
                        <text x={kiri - 8} y={y(v) + 4} textAnchor="end" fontSize="10.5" fill="#64748B">{v === 0 ? 'Rp0' : rupiahRingkas(v)}</text>
                    </g>
                ))}
                {data.map((it, i) => {
                    const x0 = kiri + lebarGrup * i + lebarGrup / 2;
                    return (
                        <g key={it.label} tabIndex={0} role="group" aria-label={dua ? `${it.label}: ${namaA} ${rupiah(it.a)}, ${namaB} ${rupiah(it.b)}` : `${it.label}: ${namaA} ${rupiah(it.a)}`} onMouseEnter={() => setAktif(i)} onMouseLeave={() => setAktif(null)} onFocus={() => setAktif(i)} onBlur={() => setAktif(null)} className="outline-none">
                            <rect x={kiri + lebarGrup * i} y={atas} width={lebarGrup} height={tinggi} fill={aktif === i ? '#EFF6FF' : 'transparent'} rx="6" />
                            <rect x={dua ? x0 - lebarBatang - 1 : x0 - lebarBatang / 2} y={y(it.a)} width={lebarBatang} height={Math.max(y(0) - y(it.a), 0)} rx="3" fill={warnaA} />
                            {dua && <rect x={x0 + 1} y={y(it.b)} width={lebarBatang} height={Math.max(y(0) - y(it.b), 0)} rx="3" fill={warnaB} />}
                            <text x={x0} y={H - 9} textAnchor="middle" fontSize="11" fill="#334155">{it.label}</text>
                        </g>
                    );
                })}
            </svg>
            {d && (
                <div role="status" className="pointer-events-none absolute right-2 top-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs shadow-lg">
                    <p className="font-bold text-slate-900">{d.label}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-slate-600"><span className="h-2 w-2 rounded-sm" style={{ background: warnaA }} />{namaA}: <strong className="text-slate-900 tabular-nums">{rupiah(d.a)}</strong></p>
                    {dua && <p className="mt-0.5 flex items-center gap-1.5 text-slate-600"><span className="h-2 w-2 rounded-sm" style={{ background: warnaB }} />{namaB}: <strong className="text-slate-900 tabular-nums">{rupiah(d.b)}</strong></p>}
                </div>
            )}
            <figcaption className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[11px] font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm" style={{ background: warnaA }} />{namaA}</span>
                {dua && <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm" style={{ background: warnaB }} />{namaB}</span>}
            </figcaption>
            <div className="sr-only"><table>
                <caption>{judul}</caption>
                <thead><tr><th>Periode</th><th>{namaA}</th>{dua && <th>{namaB}</th>}</tr></thead>
                <tbody>{data.map((it) => <tr key={it.label}><td>{it.label}</td><td>{rupiah(it.a)}</td>{dua && <td>{rupiah(it.b)}</td>}</tr>)}</tbody>
            </table></div>
        </figure>
    );
}

// Batang tunggal (mis. penggunaan dana per bulan, penerimaan per tanggal).
export function SimpleBars({ data, warna = WARNA_MASUK, nama = 'Jumlah', judul }) {
    return <GroupedBars data={data.map((d) => ({ label: d.label, a: d.nilai, b: 0 }))} namaA={nama} namaB="" warnaA={warna} judul={judul} />;
}

// Batang horizontal: dana digunakan terhadap alokasi per sektor.
export function PerbandinganBars({ data, judul }) {
    return (
        <ul className="space-y-3" aria-label={judul}>
            {data.map((d) => (
                <li key={d.id} title={`${d.nama}: ${rupiah(d.digunakan)} dari ${rupiah(d.total)} (${persen(d.digunakan, d.total)})`}>
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                        <span className="truncate font-semibold text-slate-800">{d.nama}</span>
                        <span className="shrink-0 text-slate-500"><strong className="text-slate-900 tabular-nums">{persen(d.digunakan, d.total)}</strong> terpakai</span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${Math.min(d.persen, 100)}%`, background: d.warna }} />
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-400 tabular-nums">{rupiah(d.digunakan)} dari {rupiah(d.total)}</p>
                </li>
            ))}
        </ul>
    );
}

// Donat + legenda. data: [{ id, nama, nilai, warna }]
export function Donut({ data, judul, labelTengah = 'Total' }) {
    const [aktif, setAktif] = useState(null);
    const total = data.reduce((a, d) => a + d.nilai, 0);
    let kumulatif = 0;
    const irisan = data.map((d) => {
        const p = total > 0 ? (d.nilai / total) * 100 : 0;
        const awal = kumulatif;
        kumulatif += p;
        return { ...d, p, awal };
    });
    const pilih = aktif != null ? irisan[aktif] : null;

    return (
        <div className="grid items-center gap-4 sm:grid-cols-[164px_1fr]">
            <div className="relative mx-auto h-[164px] w-[164px]">
                <svg viewBox="0 0 42 42" role="img" aria-label={judul} className="h-full w-full -rotate-90">
                    <circle cx="21" cy="21" r="15.9155" fill="none" stroke="#F1F5F9" strokeWidth="5.5" />
                    {irisan.filter((s) => s.p > 0).map((s) => (
                        <circle
                            key={s.id}
                            cx="21" cy="21" r="15.9155" fill="none" stroke={s.warna} strokeWidth={aktif === irisan.indexOf(s) ? 6.5 : 5.5}
                            strokeDasharray={`${Math.max(s.p - 0.6, 0)} ${100 - Math.max(s.p - 0.6, 0)}`} strokeDashoffset={-s.awal}
                            tabIndex={0} aria-label={`${s.nama}: ${rupiah(s.nilai)} (${persen(s.nilai, total, 1)})`}
                            onMouseEnter={() => setAktif(irisan.indexOf(s))} onMouseLeave={() => setAktif(null)} onFocus={() => setAktif(irisan.indexOf(s))} onBlur={() => setAktif(null)}
                            className="cursor-pointer outline-none transition-[stroke-width]"
                        />
                    ))}
                </svg>
                <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
                    <div className="max-w-[96px]">
                        <p className="truncate text-[9.5px] font-bold uppercase tracking-wider text-slate-400">{pilih ? pilih.nama : labelTengah}</p>
                        <p className="mt-0.5 text-xs font-extrabold leading-tight text-slate-900 tabular-nums">{rupiahRingkas(pilih ? pilih.nilai : total)}</p>
                        {pilih && <p className="text-[10.5px] font-semibold text-slate-500 tabular-nums">{persen(pilih.nilai, total, 1)}</p>}
                    </div>
                </div>
            </div>
            <ul className="space-y-1">
                {irisan.map((s, i) => (
                    <li key={s.id} onMouseEnter={() => setAktif(i)} onMouseLeave={() => setAktif(null)} className={`flex items-center gap-2.5 rounded-lg px-2 py-1 text-xs transition-colors ${aktif === i ? 'bg-slate-50' : ''}`}>
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: s.warna }} aria-hidden="true" />
                        <span className="min-w-0 flex-1 truncate font-medium text-slate-700">{s.nama}</span>
                        <span className="shrink-0 text-right tabular-nums"><strong className="text-slate-900">{persen(s.nilai, total, 1)}</strong><span className="block text-[10.5px] text-slate-400">{rupiahRingkas(s.nilai)}</span></span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
