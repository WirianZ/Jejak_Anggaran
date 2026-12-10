import { Crown } from 'lucide-react';
import { Donut, PerbandinganBars } from '../charts';
import { persen } from '../../shared/bukukasformat';

// Visualisasi tab Alokasi: perbandingan penggunaan per sektor, distribusi alokasi, dan sektor tertinggi.
export default function AlokasiChart({ sektor, tahun }) {
    const tertinggi = sektor.reduce((a, s) => (s.persen > a.persen ? s : a), sektor[0]);
    return (
        <section aria-labelledby="judul-viz-alokasi" className="space-y-4">
            <h2 id="judul-viz-alokasi" className="text-base font-bold text-navy">Visualisasi anggaran {tahun}</h2>
            {tertinggi && tertinggi.persen > 0 && (
                <p className="flex flex-wrap items-center gap-2 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-4 py-3 text-[13px] text-[#78350F]">
                    <Crown className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Penggunaan tertinggi: <strong>{tertinggi.nama}</strong> sebesar <strong>{persen(tertinggi.digunakan, tertinggi.total)}</strong> dari alokasinya.
                </p>
            )}
            <div className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
                    <h3 className="mb-4 text-sm font-bold text-navy">Perbandingan penggunaan antar sektor</h3>
                    <PerbandinganBars data={sektor} judul="Perbandingan penggunaan anggaran empat sektor" />
                </div>
                <div className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
                    <h3 className="mb-4 text-sm font-bold text-navy">Distribusi alokasi anggaran</h3>
                    <Donut data={sektor.map((s) => ({ id: s.id, nama: s.nama, nilai: s.total, warna: s.warna }))} judul="Distribusi alokasi anggaran per sektor" labelTengah="Total alokasi" />
                </div>
            </div>
        </section>
    );
}
