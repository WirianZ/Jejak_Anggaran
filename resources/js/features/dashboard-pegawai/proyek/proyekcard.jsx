import { Link } from '@inertiajs/react';
import { CalendarDays, Eye, MapPin, Pencil, ShieldAlert, Trash2 } from 'lucide-react';
import ProyekStatusBadge, { ProgressBar } from './proyekstatus';
import { rupiah, rupiahRingkas } from './proyekformat';
import { urlDetail, urlUbah } from './proyekurl';

const tombolBiru =
    'inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-cta bg-cta px-4 text-sm font-semibold text-white transition-colors hover:border-cta-hover hover:bg-cta-hover focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2';
const tombolPutih =
    'inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-edge bg-white px-3 text-sm font-semibold text-navy transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary';

function Angka({ label, nilai, penuh, warna = 'text-navy' }) {
    return (
        <div className="min-w-0">
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">{label}</dt>
            <dd className={`mt-0.5 truncate text-sm font-bold ${warna}`} title={penuh}>{nilai}</dd>
        </div>
    );
}

// Kartu satu proyek: ringkasan anggaran, progres, dan tiga aksi (detail, ubah, audit).
export default function ProyekCard({ proyek: p, onHapus }) {
    const sisa = Math.max(0, p.anggaran - p.terpakai);
    const laporanBaru = p.audit.filter((a) => a.status === 'baru').length;

    return (
        <article className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-shadow hover:shadow-md">
            <div className="relative aspect-[16/9] bg-soft">
                <img src={p.foto} alt={`Foto proyek ${p.nama}`} loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute left-3 top-3"><ProyekStatusBadge status={p.status} /></div>
                <button
                    type="button"
                    onClick={() => onHapus(p)}
                    aria-label={`Hapus proyek ${p.nama}`}
                    className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white/95 text-body shadow transition-colors hover:text-alert focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary"
                >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
            </div>

            <div className="flex flex-1 flex-col gap-4 p-5">
                <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                        <span className="rounded-full bg-soft px-2.5 py-1 text-cta">{p.kategori}</span>
                        <span className="inline-flex items-center gap-1 text-muted"><CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />TA {p.tahun}</span>
                    </div>
                    <h2 className="line-clamp-2 text-base font-bold leading-snug tracking-[-0.01em] text-navy">{p.nama}</h2>
                    <p className="flex items-start gap-1.5 text-[13px] text-muted">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className="line-clamp-1">{p.lokasi} · Dusun {p.dusun}</span>
                    </p>
                    <p className="line-clamp-2 text-sm leading-relaxed text-body">{p.deskripsi}</p>
                </div>

                <dl className="grid grid-cols-3 gap-2 rounded-xl bg-surface p-3">
                    <Angka label="Anggaran" nilai={rupiahRingkas(p.anggaran)} penuh={rupiah(p.anggaran)} />
                    <Angka label="Terpakai" nilai={rupiahRingkas(p.terpakai)} penuh={rupiah(p.terpakai)} warna="text-cta" />
                    <Angka label="Sisa" nilai={rupiahRingkas(sisa)} penuh={rupiah(sisa)} warna="text-[#15803D]" />
                </dl>

                <div className="mt-auto space-y-1.5">
                    <div className="flex items-center justify-between text-[13px]">
                        <span className="font-semibold text-navy">Progres</span>
                        <span className="font-bold text-navy">{p.progres}%</span>
                    </div>
                    <ProgressBar nilai={p.progres} status={p.status} label={`Progres ${p.nama}`} />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-line p-4">
                <Link href={urlDetail(p.id)} className={`${tombolBiru} col-span-2`}>
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    Lihat Detail
                </Link>
                <Link href={urlUbah(p.id)} className={tombolPutih}>
                    <Pencil className="h-4 w-4" aria-hidden="true" />
                    Edit Proyek
                </Link>
                <Link href={urlDetail(p.id, 'audit')} className={`${tombolPutih} relative`}>
                    <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                    Hasil Audit
                    {laporanBaru > 0 && (
                        <span className="grid h-5 min-w-5 place-items-center rounded-full bg-alert px-1 text-[11px] font-bold text-white" aria-label={`${laporanBaru} laporan baru`}>{laporanBaru}</span>
                    )}
                </Link>
            </div>
        </article>
    );
}
