import { useEffect, useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { ArrowUpDown, GripVertical, MessageCircleQuestion, Pencil, Plus, Trash2 } from 'lucide-react';
import EmptyState from '../../../components/ui/emptystate';
import { aksiEdit, aksiHapus } from '../../../components/ui/aksi';
import { URL_FAQ } from './konstanta';
import StatusFaq from './statusfaq';

// Urutan hasil seret dikirim ke server (FaqController@urutan) dan disimpan di kolom `urutan`.
export default function DaftarFaq({ faq }) {
    const [daftar, setDaftar] = useState(faq);
    const [asal, setAsal] = useState(null);
    useEffect(() => setDaftar(faq), [faq]);

    const taruh = (tujuan) => {
        if (asal === null || asal === tujuan) return;
        const baru = [...daftar];
        baru.splice(tujuan, 0, baru.splice(asal, 1)[0]);
        setDaftar(baru);
        setAsal(null);
        router.post(`${URL_FAQ}/urutan`, { ids: baru.map((f) => f.id) }, { preserveScroll: true, preserveState: true });
    };
    const hapus = (f) => window.confirm(`Hapus FAQ “${f.pertanyaan}”?`) && router.delete(`${URL_FAQ}/${f.id}`, { preserveScroll: true });

    return (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm" aria-label="Daftar FAQ">
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-100 px-4 py-3.5 sm:px-5">
                <div>
                    <h2 className="text-[15px] font-bold tracking-tight text-slate-900">Daftar FAQ</h2>
                    <p className="mt-0.5 text-xs text-slate-500">Urutan di bawah mengikuti tampilan pada halaman publik.</p>
                </div>
                {daftar.length > 1 && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/80 bg-blue-50 px-3 py-1 text-[11px] font-semibold text-blue-700">
                        <ArrowUpDown className="h-3 w-3 shrink-0" aria-hidden="true" />
                        Seret untuk urutkan
                    </span>
                )}
            </div>

            {daftar.length === 0 ? (
                <EmptyState
                    ikon={MessageCircleQuestion}
                    judul="Belum ada FAQ"
                    deskripsi="Tambahkan pertanyaan pertama untuk halaman publik."
                    aksi={
                        <Link
                            href={`${URL_FAQ}/tambah`}
                            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700"
                        >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />Tambah FAQ
                        </Link>
                    }
                />
            ) : (
                <ul className="divide-y divide-slate-100">
                    {daftar.map((f, i) => (
                        <li
                            key={f.id}
                            draggable
                            onDragStart={() => setAsal(i)}
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={() => taruh(i)}
                            onDragEnd={() => setAsal(null)}
                            className={`flex flex-col gap-3 px-4 py-3 transition-colors hover:bg-slate-50/70 sm:flex-row sm:items-center sm:gap-3.5 sm:px-5 ${
                                asal === i ? 'bg-blue-50/40 opacity-60' : ''
                            }`}
                        >
                            <div className="flex min-w-0 flex-1 items-start gap-2.5 sm:items-center sm:gap-3">
                                <span className="mt-0.5 flex shrink-0 items-center gap-1.5 sm:mt-0">
                                    <GripVertical className="h-4 w-4 cursor-grab text-slate-300 hover:text-slate-500 active:cursor-grabbing" aria-label="Pegangan seret" />
                                    <span className="grid h-7 w-8 place-items-center rounded-lg border border-slate-200/80 bg-slate-50 text-[11px] font-bold text-slate-600 tabular-nums">
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                </span>
                                <div className="min-w-0 flex-1">
                                    <p className="text-[13px] font-bold leading-snug text-slate-900">{f.pertanyaan}</p>
                                    <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-slate-500">{f.jawaban}</p>
                                </div>
                            </div>

                            <div className="flex shrink-0 items-center justify-between gap-3 pl-12 sm:justify-end sm:pl-0">
                                <StatusFaq tampil={f.tampil} />
                                <div className="flex shrink-0 gap-1.5">
                                    <Link href={`${URL_FAQ}/${f.id}/edit`} aria-label="Edit FAQ" title="Edit FAQ" className={aksiEdit}>
                                        <Pencil className="h-4 w-4" aria-hidden="true" />
                                    </Link>
                                    <button type="button" aria-label="Hapus FAQ" title="Hapus FAQ" onClick={() => hapus(f)} className={aksiHapus}>
                                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                                    </button>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            )}

            <p className="border-t border-slate-100 bg-slate-50/50 px-4 py-2.5 text-xs text-slate-500 sm:px-5">
                Menampilkan <span className="font-semibold text-slate-800 tabular-nums">{daftar.length}</span> pertanyaan
            </p>
        </section>
    );
}
