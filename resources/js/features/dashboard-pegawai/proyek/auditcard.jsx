import { CalendarDays, Eye, MessageSquare, Paperclip, UserRound } from 'lucide-react';
import { aksiLihat } from '../../../components/ui/aksi';
import { AuditStatusBadge } from './proyekstatus';
import { samarkanNama, tanggalIndo } from './proyekformat';

// Nama pelapor selalu disamarkan di daftar. Pelapor anonim tidak punya nama sama sekali.
export const namaPelapor = (pelapor) => (pelapor.anonim ? 'Pelapor anonim' : samarkanNama(pelapor.nama));

export default function AuditCard({ laporan: a, onBuka }) {
    return (
        <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-150 hover:border-blue-200 hover:shadow-md sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-2.5">
                <div className="min-w-0 flex-1 space-y-1.5">
                    <span className="inline-block rounded-full border border-blue-200/80 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">{a.kategori}</span>
                    <h3 className="text-sm font-bold leading-snug text-slate-900 sm:text-[15px]">{a.judul}</h3>
                </div>
                <AuditStatusBadge status={a.status} />
            </div>
            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]">{a.isi}</p>
            <div className="mt-3 flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
                <p className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1"><UserRound className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />{namaPelapor(a.pelapor)}</span>
                    <span className="inline-flex items-center gap-1 tabular-nums"><CalendarDays className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />{tanggalIndo(a.tanggal)}</span>
                    {a.lampiran.length > 0 && <span className="inline-flex items-center gap-1"><Paperclip className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />{a.lampiran.length} lampiran</span>}
                    <span className="inline-flex items-center gap-1"><MessageSquare className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />{a.tanggapan.filter((t) => t.jenis === 'tanggapan').length} tanggapan</span>
                </p>
                <button
                    type="button"
                    onClick={() => onBuka(a.id)}
                    aria-label={`Buka laporan: ${a.judul}`}
                    title="Lihat detail laporan"
                    className={aksiLihat}
                >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                </button>
            </div>
        </article>
    );
}
