import { Crown } from 'lucide-react';
import { Donut, PerbandinganBars } from '../charts';
import { persen } from '../../shared/bukukasformat';

// Visualisasi tab Alokasi: perbandingan penggunaan per sektor, distribusi alokasi, dan sektor tertinggi.
export default function AlokasiChart({ sektor, tahun }) {
    const tertinggi = sektor.reduce((a, s) => (s.persen > a.persen ? s : a), sektor[0]);
    return (
        <section aria-labelledby="judul-viz-alokasi" className="space-y-3">
            <h2 id="judul-viz-alokasi" className="text-sm font-bold tracking-tight text-slate-900 sm:text-[15px]">Visualisasi anggaran {tahun}</h2>
            {tertinggi && tertinggi.persen > 0 && (
                <p className="flex flex-wrap items-center gap-2 rounded-xl border border-amber-200/80 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-800">
                    <Crown className="h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden="true" />
                    <span>Penggunaan tertinggi: <strong className="font-semibold text-amber-900">{tertinggi.nama}</strong> sebesar <strong className="font-semibold text-amber-900 tabular-nums">{persen(tertinggi.digunakan, tertinggi.total)}</strong> dari alokasinya.</span>
                </p>
            )}
            <div className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                    <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">Perbandingan penggunaan</h3>
                    <PerbandinganBars data={sektor} judul="Perbandingan penggunaan anggaran empat sektor" />
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                    <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">Distribusi alokasi</h3>
                    <Donut data={sektor.map((s) => ({ id: s.id, nama: s.nama, nilai: s.total, warna: s.warna }))} judul="Distribusi alokasi anggaran per sektor" labelTengah="Total alokasi" />
                </div>
            </div>
        </section>
    );
}
