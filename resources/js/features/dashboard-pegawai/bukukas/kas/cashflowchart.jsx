import { useMemo, useState } from 'react';
import { GroupedBars } from '../charts';
import { arusBulanan } from '../../shared/bukukashitung';
import { BULAN, rupiah } from '../../shared/bukukasformat';

const PERIODE = [{ n: 3, label: '3 bulan' }, { n: 6, label: '6 bulan' }, { n: 12, label: '12 bulan' }];

// Grafik arus kas: pemasukan vs pengeluaran per bulan, dengan filter 3/6/12 bulan terakhir.
export default function CashFlowChart({ transaksi, tahun }) {
    const [n, setN] = useState(6);
    const data = useMemo(() => arusBulanan(transaksi, n, BULAN), [transaksi, n]);
    const masuk = data.reduce((a, d) => a + d.masuk, 0);
    const keluar = data.reduce((a, d) => a + d.keluar, 0);

    return (
        <section aria-labelledby="judul-arus-kas" className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <h2 id="judul-arus-kas" className="text-base font-bold text-navy">Grafik arus kas {tahun}</h2>
                    <p className="mt-0.5 text-[13px] text-muted">Pemasukan: <strong className="text-navy">{rupiah(masuk)}</strong> · Pengeluaran: <strong className="text-navy">{rupiah(keluar)}</strong> · Selisih: <strong className="text-navy">{rupiah(masuk - keluar)}</strong></p>
                </div>
                <div role="group" aria-label="Periode grafik" className="inline-flex gap-1 rounded-xl bg-[#E8EEF5] p-1">
                    {PERIODE.map((p) => (
                        <button key={p.n} type="button" aria-pressed={n === p.n} onClick={() => setN(p.n)} className={`rounded-lg px-3 py-1.5 text-[13px] font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${n === p.n ? 'bg-white text-navy shadow-sm' : 'text-body hover:text-navy'}`}>
                            {p.label}
                        </button>
                    ))}
                </div>
            </div>
            <div className="mt-4">
                {data.length === 0 ? (
                    <p className="py-10 text-center text-sm text-muted">Belum ada transaksi pada tahun ini.</p>
                ) : (
                    <GroupedBars data={data.map((d) => ({ label: d.label, a: d.masuk, b: d.keluar }))} judul={`Pemasukan dan pengeluaran ${n} bulan terakhir tahun ${tahun}`} />
                )}
            </div>
        </section>
    );
}
