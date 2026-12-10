import { Donut } from '../charts';

// Donat kontribusi tiap sumber terhadap total pendapatan diterima.
export default function PendapatanChart({ sumber, tahun }) {
    const data = sumber.filter((s) => s.diterima > 0).map((s) => ({ id: s.id, nama: s.nama, nilai: s.diterima, warna: s.warna }));
    return (
        <section aria-labelledby="judul-kontribusi" className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
            <h2 id="judul-kontribusi" className="mb-4 text-base font-bold text-navy">Kontribusi sumber pendapatan {tahun}</h2>
            {data.length === 0 ? <p className="py-8 text-center text-sm text-muted">Belum ada dana diterima.</p> : <Donut data={data} judul="Kontribusi tiap sumber terhadap total pendapatan diterima" labelTengah="Total diterima" />}
        </section>
    );
}
