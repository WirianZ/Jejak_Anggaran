import { useMemo, useState } from 'react';
import { GroupedBars } from '../charts';
import { arusBulanan } from '../../shared/bukukashitung';
import { BULAN, rupiah } from '../../shared/bukukasformat';

const PERIODE = [{ n: 3, label: '3 bln' }, { n: 6, label: '6 bln' }, { n: 12, label: '12 bln' }];

// Grafik arus kas: pemasukan vs pengeluaran per bulan, dengan filter 3/6/12 bulan terakhir.
export default function CashFlowChart({ transaksi, tahun }) {
    const [n, setN] = useState(6);
    const data = useMemo(() => arusBulanan(transaksi, n, BULAN), [transaksi, n]);
    const masuk = data.reduce((a, d) => a + d.masuk, 0);
    const keluar = data.reduce((a, d) => a + d.keluar, 0);

    return (
        <section aria-labelledby="judul-arus-kas" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex flex-col gap-2.5 border-b border-slate-100 pb-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                    <h2 id="judul-arus-kas" className="text-sm font-bold tracking-tight text-slate-900 sm:text-[15px]">Grafik arus kas {tahun}</h2>
                    <p className="mt-0.5 text-[11px] text-slate-500 sm:text-xs">
                        Masuk: <strong className="font-semibold text-blue-700 tabular-nums">{rupiah(masuk)}</strong> · Keluar: <strong className="font-semibold text-orange-700 tabular-nums">{rupiah(keluar)}</strong> · Selisih: <strong className="font-semibold text-slate-900 tabular-nums">{rupiah(masuk - keluar)}</strong>
                    </p>
                </div>
                <div role="group" aria-label="Periode grafik" className="inline-flex w-fit shrink-0 gap-1 rounded-xl border border-slate-200 bg-slate-50/70 p-0.5">
                    {PERIODE.map((p) => {
                        const on = n === p.n;
                        return (
                            <button
                                key={p.n}
                                type="button"
                                aria-pressed={on}
                                onClick={() => setN(p.n)}
                                className={`h-7 rounded-lg px-2.5 text-[11px] font-semibold transition-all focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30 ${
                                    on ? 'bg-blue-600 text-white shadow-2xs' : 'text-slate-600 hover:bg-white hover:text-slate-900'
                                }`}
                            >
                                {p.label}
                            </button>
                        );
                    })}
                </div>
            </div>
            <div className="mt-3">
                {data.length === 0 ? (
                    <p className="py-8 text-center text-xs text-slate-500">Belum ada transaksi pada tahun ini.</p>
                ) : (
                    <GroupedBars data={data.map((d) => ({ label: d.label, a: d.masuk, b: d.keluar }))} judul={`Pemasukan dan pengeluaran ${n} bulan terakhir tahun ${tahun}`} />
                )}
            </div>
        </section>
    );
}
