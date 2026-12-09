import { Clock } from 'lucide-react';
import { kartu } from '../jenis-surat/bagian';
import { ikonKotak } from './konstanta';

export default function RiwayatPerubahan({ riwayat }) {
    return (
        <section className={`${kartu} space-y-3`}>
            <div className="flex items-center gap-3">
                <span className={ikonKotak}><Clock className="h-5 w-5" aria-hidden="true" /></span>
                <h2 className="font-bold text-navy">Riwayat Perubahan</h2>
            </div>
            <ol className="divide-y divide-line">
                {riwayat.map((r) => (
                    <li key={r.judul} className="py-3">
                        <p className="text-sm font-bold text-navy">{r.judul}</p>
                        <p className="text-xs text-muted">{r.waktu}</p>
                        <p className="mt-0.5 text-[13px] text-body">{r.ket}</p>
                    </li>
                ))}
            </ol>
        </section>
    );
}