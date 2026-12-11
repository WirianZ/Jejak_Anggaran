import { Archive, ArchiveRestore, CircleX, Inbox, MessageSquare, RefreshCw } from 'lucide-react';
import StatusBadge from '../shared/pengaduanstatus';
import { waktuIndo } from '../shared/pengaduanformat';

const JENIS = {
    dibuat: { ikon: Inbox, titik: 'bg-soft text-cta', judul: 'Laporan diterima' },
    status: { ikon: RefreshCw, titik: 'bg-[#EDE9FE] text-[#5B21B6]', judul: 'Status diperbarui' },
    tanggapan: { ikon: MessageSquare, titik: 'bg-[#DBEAFE] text-[#1D4ED8]', judul: 'Tanggapan dikirim' },
    tolak: { ikon: CircleX, titik: 'bg-[#FEE2E2] text-[#991B1B]', judul: 'Laporan ditolak' },
    arsip: { ikon: Archive, titik: 'bg-surface text-body', judul: 'Diarsipkan' },
    pulihkan: { ikon: ArchiveRestore, titik: 'bg-surface text-body', judul: 'Dipulihkan dari arsip' },
};

// Timeline proses penanganan, terbaru di atas. Hanya menambah; riwayat tidak bisa diedit atau dihapus.
export default function ComplaintTimeline({ riwayat }) {
    const urut = [...riwayat].sort((a, b) => b.waktu.localeCompare(a.waktu));

    return (
        <ol className="relative space-y-5" aria-label="Timeline penanganan">
            <span className="absolute bottom-2 left-[15px] top-2 w-px bg-line" aria-hidden="true" />
            {urut.map((r) => {
                const j = JENIS[r.jenis] ?? JENIS.status;
                const Ikon = j.ikon;
                return (
                    <li key={r.id} className="relative flex gap-3">
                        <span className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full ring-4 ring-white ${j.titik}`}>
                            <Ikon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 pb-0.5">
                            <p className="text-sm font-semibold text-navy">{j.judul}</p>
                            {r.ke && (
                                <p className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-muted">
                                    {r.dari && <><StatusBadge status={r.dari} /><span aria-hidden="true">→</span></>}
                                    <StatusBadge status={r.ke} />
                                </p>
                            )}
                            {r.keterangan && <p className="mt-1 text-[13px] leading-snug text-body">{r.keterangan}</p>}
                            <p className="mt-1 text-xs text-muted">
                                <time dateTime={r.waktu}>{waktuIndo(r.waktu)}</time> · {r.oleh}
                            </p>
                        </div>
                    </li>
                );
            })}
        </ol>
    );
}
