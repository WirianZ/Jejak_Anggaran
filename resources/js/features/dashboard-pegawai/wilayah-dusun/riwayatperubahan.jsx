import { Clock } from 'lucide-react';

// Riwayat sebagai garis waktu: titik biru di jalur vertikal, entri terbaru di atas.
export default function RiwayatPerubahan({ riwayat }) {
    return (
        <section className="space-y-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-blue-100 bg-blue-50 text-blue-600">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="text-sm font-bold text-slate-900">Riwayat Perubahan</h2>
            </div>
            <ol className="relative ml-2 space-y-3.5 border-l-2 border-slate-200 pl-5">
                {riwayat.map((r, i) => (
                    <li key={r.judul} className="relative">
                        <span
                            className={`absolute -left-[1.72rem] top-1 h-2.5 w-2.5 rounded-full ring-4 ring-white ${
                                i === 0 ? 'bg-blue-600' : 'bg-slate-300'
                            }`}
                            aria-hidden="true"
                        />
                        <p className="text-xs font-bold text-slate-900">{r.judul}</p>
                        <p className="text-[11px] text-slate-400">{r.waktu}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{r.ket}</p>
                    </li>
                ))}
            </ol>
        </section>
    );
}
