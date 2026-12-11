import { Clock } from 'lucide-react';
import { ikonPeta, panel } from './konstanta';

// Riwayat sebagai garis waktu: titik hijau di jalur vertikal, entri terbaru di atas.
export default function RiwayatPerubahan({ riwayat }) {
    return (
        <section className={`${panel} space-y-4 p-5`}>
            <div className="flex items-center gap-3">
                <span className={ikonPeta}><Clock className="h-5 w-5" aria-hidden="true" /></span>
                <h2 className="font-bold text-navy">Riwayat Perubahan</h2>
            </div>
            <ol className="relative ml-2 space-y-4 border-l-2 border-[#CFE8E1] pl-5">
                {riwayat.map((r, i) => (
                    <li key={r.judul} className="relative">
                        <span className={`absolute -left-[1.78rem] top-1 h-3 w-3 rounded-full ring-4 ring-white ${i === 0 ? 'bg-[#0F766E]' : 'bg-[#94A3B8]'}`} aria-hidden="true" />
                        <p className="text-sm font-bold text-navy">{r.judul}</p>
                        <p className="text-xs text-body">{r.waktu}</p>
                        <p className="mt-0.5 text-[13px] text-body">{r.ket}</p>
                    </li>
                ))}
            </ol>
        </section>
    );
}
