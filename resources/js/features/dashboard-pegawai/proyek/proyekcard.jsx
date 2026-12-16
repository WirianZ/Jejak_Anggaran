import { Link } from '@inertiajs/react';
import { CalendarDays, Eye, MapPin, Pencil, ShieldAlert, Trash2 } from 'lucide-react';
import { aksiAudit, aksiEdit, aksiHapus, aksiLihat } from '../../../components/ui/aksi';
import ProyekStatusBadge, { ProgressBar } from './proyekstatus';
import { rupiah, rupiahRingkas } from './proyekformat';
import { urlDetail, urlUbah } from './proyekurl';

function Angka({ label, nilai, penuh, warna = 'text-slate-900' }) {
    return (
        <div className="min-w-0">
            <dt className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400">{label}</dt>
            <dd className={`mt-0.5 truncate text-[11px] font-bold tabular-nums ${warna}`} title={penuh}>{nilai}</dd>
        </div>
    );
}

// Kartu satu proyek (ringkas): ringkasan anggaran, progres, dan empat aksi ikon (detail, edit, audit, hapus).
export default function ProyekCard({ proyek: p, onHapus }) {
    const sisa = Math.max(0, p.anggaran - p.terpakai);
    const laporanBaru = p.audit.filter((a) => a.status === 'baru').length;

    return (
        <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:border-blue-200 hover:shadow-md">
            <div className="relative h-36 overflow-hidden bg-slate-100 sm:h-40">
                <img src={p.foto} alt={`Foto proyek ${p.nama}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                <div className="absolute left-2.5 top-2.5"><ProyekStatusBadge status={p.status} /></div>
            </div>

            <div className="flex flex-1 flex-col gap-2.5 p-3.5">
                <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] font-semibold">
                        <span className="rounded-full border border-blue-200/80 bg-blue-50 px-2 py-0.5 text-blue-700">{p.kategori}</span>
                        <span className="inline-flex items-center gap-1 text-slate-400"><CalendarDays className="h-3 w-3" aria-hidden="true" />TA {p.tahun}</span>
                    </div>
                    <h2 className="line-clamp-2 text-[13.5px] font-bold leading-snug tracking-tight text-slate-900">{p.nama}</h2>
                    <p className="flex items-center gap-1 text-[11px] text-slate-500">
                        <MapPin className="h-3 w-3 shrink-0 text-slate-400" aria-hidden="true" />
                        <span className="truncate">{p.lokasi} · Dusun {p.dusun}</span>
                    </p>
                    <p className="line-clamp-1 text-[11px] text-slate-500">{p.deskripsi}</p>
                </div>

                <dl className="grid grid-cols-3 gap-1.5 rounded-xl border border-slate-200/70 bg-slate-50/80 px-2.5 py-2">
                    <Angka label="Anggaran" nilai={rupiahRingkas(p.anggaran)} penuh={rupiah(p.anggaran)} />
                    <Angka label="Terpakai" nilai={rupiahRingkas(p.terpakai)} penuh={rupiah(p.terpakai)} warna="text-blue-600" />
                    <Angka label="Sisa" nilai={rupiahRingkas(sisa)} penuh={rupiah(sisa)} warna="text-emerald-600" />
                </dl>

                <div className="mt-auto space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-slate-500">Progres fisik</span>
                        <span className="font-bold text-slate-900 tabular-nums">{p.progres}%</span>
                    </div>
                    <ProgressBar nilai={p.progres} status={p.status} tinggi="h-1.5" label={`Progres ${p.nama}`} />
                </div>
            </div>

            <div className="flex items-center justify-end gap-1.5 border-t border-slate-100 px-3.5 py-2.5">
                <Link href={urlDetail(p.id)} aria-label={`Lihat detail proyek ${p.nama}`} title="Lihat detail" className={aksiLihat}>
                    <Eye className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href={urlUbah(p.id)} aria-label={`Edit proyek ${p.nama}`} title="Edit proyek" className={aksiEdit}>
                    <Pencil className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href={urlDetail(p.id, 'audit')} aria-label={`Hasil audit proyek ${p.nama}${laporanBaru > 0 ? ` (${laporanBaru} laporan baru)` : ''}`} title="Hasil audit" className={aksiAudit}>
                    <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                    {laporanBaru > 0 && (
                        <span className="absolute -right-1.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-rose-600 px-1 text-[9px] font-bold leading-none text-white ring-2 ring-white tabular-nums" aria-hidden="true">
                            {laporanBaru}
                        </span>
                    )}
                </Link>
                <button
                    type="button"
                    onClick={() => onHapus(p)}
                    aria-label={`Hapus proyek ${p.nama}`}
                    title="Hapus proyek"
                    className={aksiHapus}
                >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
            </div>
        </article>
    );
}
