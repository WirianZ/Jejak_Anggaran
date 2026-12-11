import SuratStatusBadge from '../shared/suratstatus';
import { Kartu } from './kartu';

// Linimasa perubahan status, yang terbaru di atas.
export default function RiwayatStatus({ riwayat }) {
    return (
        <Kartu judul="Riwayat pengajuan">
            {riwayat.length ? (
                <ol className="space-y-4">
                    {riwayat.map((r) => (
                        <li key={r.id} className="relative border-l-2 border-line pl-4">
                            <span className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-cta" aria-hidden="true" />
                            <SuratStatusBadge status={r.status} />
                            <p className="mt-1.5 text-xs text-muted">{r.waktu}{r.oleh ? ` · ${r.oleh}` : ''}</p>
                            {r.catatan && <p className="mt-1 text-[13px] leading-relaxed text-body">{r.catatan}</p>}
                        </li>
                    ))}
                </ol>
            ) : (
                <p className="text-[13px] text-muted">Belum ada riwayat.</p>
            )}
        </Kartu>
    );
}
