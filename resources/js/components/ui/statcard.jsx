import { TrendingDown, TrendingUp } from 'lucide-react';

// Kartu statistik: ikon di kiri, angka + label di kanan (sejajar dengan ikon), dan indikator perubahan (hanya bila datanya ada).
// ikon: elemen siap pakai, mis. <Svg>...</Svg> dari components/ui/icon.jsx (sama seperti SummaryCard di dashboard warga).
// perubahan: angka persen terhadap periode lalu, contoh 12 atau -5. Kosongkan bila belum tersedia.
export default function StatCard({ label, nilai, ikon, warna = 'bg-soft text-cta', perubahan }) {
    const ada = typeof perubahan === 'number';
    const naik = ada && perubahan >= 0;

    return (
        <div className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-sm sm:p-5">
            <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${warna}`}>{ikon}</span>
            <div className="min-w-0">
                <p className="text-3xl font-bold leading-none tracking-[-0.02em] text-navy">{nilai}</p>
                <p className="mt-1.5 text-sm font-semibold leading-snug text-navy">{label}</p>
                {ada && (
                    <p className={`mt-0.5 inline-flex items-center gap-1 text-xs font-semibold ${naik ? 'text-[#15803D]' : 'text-alert'}`}>
                        {naik ? <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" /> : <TrendingDown className="h-3.5 w-3.5" aria-hidden="true" />}
                        {naik ? '+' : ''}{perubahan}% dari bulan lalu
                    </p>
                )}
            </div>
        </div>
    );
}