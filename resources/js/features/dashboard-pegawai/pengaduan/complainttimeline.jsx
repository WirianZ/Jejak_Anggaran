import { Archive, ArchiveRestore, CircleX, Inbox, MessageSquare, RefreshCw } from 'lucide-react';
import StatusBadge from '../shared/pengaduanstatus';
import { waktuIndo } from '../shared/pengaduanformat';

const JENIS = {
    dibuat: { ikon: Inbox, titik: 'border-blue-200/80 bg-blue-50 text-blue-600', judul: 'Laporan diterima' },
    status: { ikon: RefreshCw, titik: 'border-violet-200/80 bg-violet-50 text-violet-600', judul: 'Status diperbarui' },
    tanggapan: { ikon: MessageSquare, titik: 'border-blue-200/80 bg-blue-50 text-blue-600', judul: 'Tanggapan dikirim' },
    tolak: { ikon: CircleX, titik: 'border-rose-200/80 bg-rose-50 text-rose-600', judul: 'Laporan ditolak' },
    arsip: { ikon: Archive, titik: 'border-slate-200 bg-slate-50 text-slate-500', judul: 'Diarsipkan' },
    pulihkan: { ikon: ArchiveRestore, titik: 'border-emerald-200/80 bg-emerald-50 text-emerald-600', judul: 'Dipulihkan dari arsip' },
};

// Timeline proses penanganan, terbaru di atas. Hanya menambah; riwayat tidak bisa diedit atau dihapus.
export default function ComplaintTimeline({ riwayat }) {
    const urut = [...riwayat].sort((a, b) => b.waktu.localeCompare(a.waktu));

    return (
        <ol className="relative space-y-4" aria-label="Timeline penanganan">
            <span className="absolute bottom-2 left-[15px] top-2 w-px bg-slate-200" aria-hidden="true" />
            {urut.map((r) => {
                const j = JENIS[r.jenis] ?? JENIS.status;
                const Ikon = j.ikon;
                return (
                    <li key={r.id} className="relative flex gap-3">
                        <span className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border ring-4 ring-white ${j.titik}`}>
                            <Ikon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 pb-0.5">
                            <p className="text-xs font-bold text-slate-900 sm:text-[13px]">{j.judul}</p>
                            {r.ke && (
                                <p className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400">
                                    {r.dari && <><StatusBadge status={r.dari} /><span aria-hidden="true">→</span></>}
                                    <StatusBadge status={r.ke} />
                                </p>
                            )}
                            {r.keterangan && <p className="mt-1 text-xs leading-snug text-slate-600">{r.keterangan}</p>}
                            <p className="mt-1 text-[11px] text-slate-400">
                                <time dateTime={r.waktu}>{waktuIndo(r.waktu)}</time> · {r.oleh}
                            </p>
                        </div>
                    </li>
                );
            })}
        </ol>
    );
}
