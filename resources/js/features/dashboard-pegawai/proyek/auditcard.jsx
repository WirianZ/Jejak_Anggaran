import { CalendarDays, MessageSquare, Paperclip, UserRound } from 'lucide-react';
import { AuditStatusBadge } from './proyekstatus';
import { samarkanNama, tanggalIndo } from './proyekformat';

// Nama pelapor selalu disamarkan di daftar. Pelapor anonim tidak punya nama sama sekali.
export const namaPelapor = (pelapor) => (pelapor.anonim ? 'Pelapor anonim' : samarkanNama(pelapor.nama));

export default function AuditCard({ laporan: a, onBuka }) {
    return (
        <article className="rounded-2xl border border-line bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 space-y-1.5">
                    <span className="inline-block rounded-full bg-soft px-2.5 py-1 text-xs font-semibold text-cta">{a.kategori}</span>
                    <h3 className="text-[15px] font-bold leading-snug text-navy">{a.judul}</h3>
                </div>
                <AuditStatusBadge status={a.status} />
            </div>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-body">{a.isi}</p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                    <span className="inline-flex items-center gap-1"><UserRound className="h-3.5 w-3.5" aria-hidden="true" />{namaPelapor(a.pelapor)}</span>
                    <span className="inline-flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />{tanggalIndo(a.tanggal)}</span>
                    {a.lampiran.length > 0 && <span className="inline-flex items-center gap-1"><Paperclip className="h-3.5 w-3.5" aria-hidden="true" />{a.lampiran.length} lampiran</span>}
                    <span className="inline-flex items-center gap-1"><MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />{a.tanggapan.filter((t) => t.jenis === 'tanggapan').length} tanggapan</span>
                </p>
                <button type="button" onClick={() => onBuka(a.id)} aria-label={`Buka laporan: ${a.judul}`} className="inline-flex h-9 items-center rounded-lg border border-edge bg-white px-3 text-[13px] font-semibold text-navy transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary">
                    Buka
                </button>
            </div>
        </article>
    );
}
