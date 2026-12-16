import { Link } from '@inertiajs/react';
import { Check, Eye, FileCheck2, FileX2, ListChecks, Paperclip, Pencil, Trash2, TrendingUp } from 'lucide-react';
import { aksiEdit, aksiHapus, aksiLihat } from '../../../components/ui/aksi';
import { URL_JENIS, bacaDokumen } from './bagian';
import { ikonSurat, nadaUntuk } from './nada';

function Template({ ada, className = '' }) {
    const Ikon = ada ? FileCheck2 : FileX2;
    return (
        <p className={`inline-flex items-center gap-1.5 self-start rounded-md px-2 py-1 text-xs font-semibold ${ada ? 'bg-emerald-100 text-emerald-800' : 'bg-white/70 text-slate-500'} ${className}`}>
            <Ikon className="h-3.5 w-3.5" aria-hidden="true" />
            {ada ? 'Template PDF siap' : 'Belum ada template PDF'}
        </p>
    );
}

// Satu jenis surat berbentuk map arsip: tab di kiri atas, selembar kertas menyembul di kanan.
// `unggulan` = jenis yang paling banyak diajukan; tampil dua kali lebih besar dan memuat daftar dokumen.
export default function MapSurat({ j, persen = 0, unggulan = false, redup = false, disorot = false, onSorot, onHapus }) {
    const t = nadaUntuk(j.id, j.aktif);
    const Ikon = ikonSurat(j.nama_surat);
    const dokumen = bacaDokumen(j.persyaratan || '');

    return (
        <article
            onMouseEnter={() => onSorot(j.id)}
            onMouseLeave={() => onSorot(null)}
            className={`group relative flex flex-col pt-7 transition duration-200 ${unggulan ? 'sm:col-span-2 xl:row-span-2' : ''} ${redup ? 'opacity-40' : ''} ${disorot ? '-translate-y-0.5' : 'hover:-translate-y-0.5'}`}
        >
            <span aria-hidden="true" className="absolute right-5 top-1 flex h-10 w-[44%] rotate-[1.5deg] flex-col gap-1 rounded-t-md border border-slate-200 bg-white px-2.5 pt-2 transition-transform duration-200 group-hover:-translate-y-1 group-hover:rotate-[2.5deg]">
                <span className="h-0.5 w-2/3 rounded-full bg-slate-200" />
                <span className="h-0.5 w-2/5 rounded-full bg-slate-200" />
            </span>

            <div className={`absolute left-0 top-0 z-10 flex h-[29px] items-center gap-1.5 rounded-t-xl border border-b-0 px-3 text-[11px] font-bold ${t.tab}`}>
                <Ikon className="h-3.5 w-3.5" aria-hidden="true" />
                {j.aktif ? 'Aktif' : 'Nonaktif'}
            </div>

            <div className={`relative flex flex-1 flex-col overflow-hidden rounded-b-2xl rounded-tr-2xl border p-4 shadow-[0_6px_18px_-12px_rgb(15_23_42/0.22)] ${t.badan} ${j.aktif ? '' : 'border-dashed'}`}>
                {unggulan && <Ikon aria-hidden="true" className={`pointer-events-none absolute -bottom-6 -right-6 h-48 w-48 opacity-[0.07] ${t.tinta}`} strokeWidth={1.25} />}

                {!j.aktif && (
                    <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 -rotate-6 rounded-md border-2 border-slate-400/70 px-1.5 py-0.5 text-[11px] font-extrabold tracking-[0.18em] text-slate-400/80">
                        NONAKTIF
                    </span>
                )}

                {unggulan && j.jumlah > 0 && (
                    <span className={`mb-2 inline-flex items-center gap-1 self-start rounded-full bg-white/85 px-2.5 py-0.5 text-[11px] font-bold ${t.tinta}`}>
                        <TrendingUp className="h-3 w-3" aria-hidden="true" />
                        Paling banyak diajukan
                    </span>
                )}

                <h3 className={`font-extrabold tracking-tight text-slate-900 ${unggulan ? 'text-lg sm:text-xl' : 'text-[15px] leading-snug'}`}>{j.nama_surat}</h3>
                <p className={`mt-1 text-xs leading-relaxed text-slate-600 ${unggulan ? 'line-clamp-3 max-w-lg' : 'line-clamp-2'}`}>{j.deskripsi || 'Belum ada deskripsi.'}</p>

                {unggulan && dokumen.length > 0 && (
                    <div className="mt-4">
                        <p className="text-[11px] font-bold text-slate-600">Dokumen yang diminta dari warga</p>
                        <ul className="mt-1.5 grid gap-x-4 gap-y-1 sm:grid-cols-2">
                            {dokumen.slice(0, 6).map((d) => (
                                <li key={d.nama} className="flex items-center gap-1.5 text-xs text-slate-700">
                                    <Check className={`h-3.5 w-3.5 shrink-0 ${t.tinta}`} aria-hidden="true" />
                                    <span className="truncate">{d.nama}{!d.wajib && <span className="text-slate-400"> (jika ada)</span>}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-[11px] font-semibold text-slate-600">
                    {!unggulan && (
                        <p>
                            <span className="text-xl font-extrabold tabular-nums leading-none text-slate-900">{j.jumlah}</span>
                            <span className="ml-1">pengajuan</span>
                        </p>
                    )}
                    <span className="inline-flex items-center gap-1"><ListChecks className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />{j.isian?.length ?? 0} isian</span>
                    <span className="inline-flex items-center gap-1"><Paperclip className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />{dokumen.length} dokumen</span>
                    {unggulan && <Template ada={j.template} />}
                </div>
                {!unggulan && <Template ada={j.template} className="mt-2.5" />}

                {unggulan && (
                    <div className="mt-auto pt-5">
                        <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                            <span className="text-4xl font-extrabold tabular-nums leading-none text-slate-900 sm:text-5xl">{j.jumlah}</span>
                            <span className="text-xs font-semibold text-slate-600">pengajuan, {persen}% dari seluruh pengajuan</span>
                        </p>
                        <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/80">
                            <div style={{ width: `${persen}%` }} className={`bar-tumbuh h-full rounded-full ${t.bar}`} />
                        </div>
                    </div>
                )}

                <div className={unggulan ? 'mt-5' : 'mt-auto pt-4'}>
                    <div className={`flex items-center justify-end gap-1.5 border-t pt-3 ${t.garis}`}>
                        <Link href={`${URL_JENIS}/${j.id}`} aria-label={`Detail ${j.nama_surat}`} title="Lihat detail" className={aksiLihat}>
                            <Eye className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        <Link href={`${URL_JENIS}/${j.id}/edit`} aria-label={`Edit ${j.nama_surat}`} title="Edit jenis surat" className={aksiEdit}>
                            <Pencil className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        <button type="button" onClick={() => onHapus(j)} aria-label={`Hapus ${j.nama_surat}`} title="Hapus jenis surat" className={aksiHapus}>
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </div>
        </article>
    );
}
