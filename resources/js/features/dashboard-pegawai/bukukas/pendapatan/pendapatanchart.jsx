import { Donut } from '../charts';

// Donat kontribusi tiap sumber terhadap total pendapatan diterima.
export default function PendapatanChart({ sumber, tahun }) {
    const data = sumber.filter((s) => s.diterima > 0).map((s) => ({ id: s.id, nama: s.nama, nilai: s.diterima, warna: s.warna }));
    return (
        <section aria-labelledby="judul-kontribusi" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <h2 id="judul-kontribusi" className="mb-3 text-sm font-bold tracking-tight text-slate-900 sm:text-[15px]">Kontribusi sumber pendapatan {tahun}</h2>
            {data.length === 0 ? <p className="py-6 text-center text-xs text-slate-500">Belum ada dana diterima.</p> : <Donut data={data} judul="Kontribusi tiap sumber terhadap total pendapatan diterima" labelTengah="Total diterima" />}
        </section>
    );
}
