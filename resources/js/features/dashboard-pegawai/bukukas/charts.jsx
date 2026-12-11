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
        <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(lebar)} className="h-2.5 w-full overflow-hidden rounded-full bg-[#E8EEF5]">
            <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${lebar}%`, background: melebihi ? '#B4505C' : warna }} />
        </div>
    );
}

// Batang berpasangan per kategori (mis. pemasukan vs pengeluaran per bulan).
export function GroupedBars({ data, namaA = 'Pemasukan', namaB = 'Pengeluaran', warnaA = WARNA_MASUK, warnaB = WARNA_KELUAR, judul }) {
    const [aktif, setAktif] = useState(null);
    const dua = Boolean(namaB); // tanpa namaB: batang tunggal
    const W = 680, H = 280, kiri = 72, bawah = 34, atas = 16, kanan = 12;
    const maks = batasAtas(Math.max(0, ...data.flatMap((d) => (dua ? [d.a, d.b] : [d.a]))));
    const tinggi = H - atas - bawah;
    const y = (v) => atas + tinggi - (v / maks) * tinggi;
    const lebarGrup = (W - kiri - kanan) / Math.max(data.length, 1);
    const lebarBatang = Math.min(26, lebarGrup / 3);
    const ticks = [0, 1, 2, 3, 4].map((i) => (maks / 4) * i);
    const d = aktif != null ? data[aktif] : null;

    return (
        <figure className="relative">
            <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={judul} className="h-auto w-full">
                {ticks.map((v) => (
                    <g key={v}>
                        <line x1={kiri} x2={W - kanan} y1={y(v)} y2={y(v)} stroke="#E2E8F0" strokeWidth="1" />
                        <text x={kiri - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill="#526277">{v === 0 ? 'Rp0' : rupiahRingkas(v)}</text>
                    </g>
                ))}
                {data.map((it, i) => {
                    const x0 = kiri + lebarGrup * i + lebarGrup / 2;
                    return (
                        <g key={it.label} tabIndex={0} role="group" aria-label={dua ? `${it.label}: ${namaA} ${rupiah(it.a)}, ${namaB} ${rupiah(it.b)}` : `${it.label}: ${namaA} ${rupiah(it.a)}`} onMouseEnter={() => setAktif(i)} onMouseLeave={() => setAktif(null)} onFocus={() => setAktif(i)} onBlur={() => setAktif(null)} className="outline-none">
                            <rect x={kiri + lebarGrup * i} y={atas} width={lebarGrup} height={tinggi} fill={aktif === i ? '#EAF3FA' : 'transparent'} rx="6" />
                            <rect x={dua ? x0 - lebarBatang - 1 : x0 - lebarBatang / 2} y={y(it.a)} width={lebarBatang} height={Math.max(y(0) - y(it.a), 0)} rx="3" fill={warnaA} />
                            {dua && <rect x={x0 + 1} y={y(it.b)} width={lebarBatang} height={Math.max(y(0) - y(it.b), 0)} rx="3" fill={warnaB} />}
                            <text x={x0} y={H - 12} textAnchor="middle" fontSize="12" fill="#18324B">{it.label}</text>
                        </g>
                    );
                })}
            </svg>
            {d && (
                <div role="status" className="pointer-events-none absolute right-2 top-2 rounded-xl border border-line bg-white px-3 py-2 text-xs shadow-lg">
                    <p className="font-bold text-navy">{d.label}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-body"><span className="h-2 w-2 rounded-sm" style={{ background: warnaA }} />{namaA}: <strong className="text-navy">{rupiah(d.a)}</strong></p>
                    {dua && <p className="mt-0.5 flex items-center gap-1.5 text-body"><span className="h-2 w-2 rounded-sm" style={{ background: warnaB }} />{namaB}: <strong className="text-navy">{rupiah(d.b)}</strong></p>}
                </div>
            )}
            <figcaption className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs text-body">
                <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: warnaA }} />{namaA}</span>
                {dua && <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: warnaB }} />{namaB}</span>}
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
        <ul className="space-y-4" aria-label={judul}>
            {data.map((d) => (
                <li key={d.id} title={`${d.nama}: ${rupiah(d.digunakan)} dari ${rupiah(d.total)} (${persen(d.digunakan, d.total)})`}>
                    <div className="flex items-baseline justify-between gap-3 text-[13px]">
                        <span className="font-semibold text-navy">{d.nama}</span>
                        <span className="text-body"><strong className="text-navy">{persen(d.digunakan, d.total)}</strong> terpakai</span>
                    </div>
                    <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-[#E8EEF5]">
                        <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${Math.min(d.persen, 100)}%`, background: d.warna }} />
                    </div>
                    <p className="mt-1 text-xs text-muted">{rupiah(d.digunakan)} dari {rupiah(d.total)}</p>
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
        <div className="grid items-center gap-6 sm:grid-cols-[220px_1fr]">
            <div className="relative mx-auto h-[220px] w-[220px]">
                <svg viewBox="0 0 42 42" role="img" aria-label={judul} className="h-full w-full -rotate-90">
                    <circle cx="21" cy="21" r="15.9155" fill="none" stroke="#E8EEF5" strokeWidth="6" />
                    {irisan.filter((s) => s.p > 0).map((s) => (
                        <circle
                            key={s.id}
                            cx="21" cy="21" r="15.9155" fill="none" stroke={s.warna} strokeWidth={aktif === irisan.indexOf(s) ? 7 : 6}
                            strokeDasharray={`${Math.max(s.p - 0.6, 0)} ${100 - Math.max(s.p - 0.6, 0)}`} strokeDashoffset={-s.awal}
                            tabIndex={0} aria-label={`${s.nama}: ${rupiah(s.nilai)} (${persen(s.nilai, total, 1)})`}
                            onMouseEnter={() => setAktif(irisan.indexOf(s))} onMouseLeave={() => setAktif(null)} onFocus={() => setAktif(irisan.indexOf(s))} onBlur={() => setAktif(null)}
                            className="cursor-pointer outline-none transition-[stroke-width]"
                        />
                    ))}
                </svg>
                <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
                    <div className="max-w-[110px]">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-muted">{pilih ? pilih.nama : labelTengah}</p>
                        <p className="mt-0.5 text-sm font-bold leading-tight text-navy">{rupiah(pilih ? pilih.nilai : total)}</p>
                        {pilih && <p className="text-xs font-semibold text-body">{persen(pilih.nilai, total, 1)}</p>}
                    </div>
                </div>
            </div>
            <ul className="space-y-1.5">
                {irisan.map((s, i) => (
                    <li key={s.id} onMouseEnter={() => setAktif(i)} onMouseLeave={() => setAktif(null)} className={`flex items-center gap-3 rounded-lg px-2.5 py-1.5 text-[13px] ${aktif === i ? 'bg-surface' : ''}`}>
                        <span className="h-3 w-3 shrink-0 rounded-sm" style={{ background: s.warna }} aria-hidden="true" />
                        <span className="min-w-0 flex-1 truncate font-medium text-navy">{s.nama}</span>
                        <span className="shrink-0 text-right"><strong className="text-navy">{persen(s.nilai, total, 1)}</strong><span className="block text-xs text-muted">{rupiah(s.nilai)}</span></span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
