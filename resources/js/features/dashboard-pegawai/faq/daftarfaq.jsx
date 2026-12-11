import { useEffect, useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { ArrowUpDown, GripVertical, MessageCircleQuestion, Pencil, Plus, Trash2 } from 'lucide-react';
import EmptyState from '../../../components/ui/emptystate';
import { kartu, biru, putih } from '../jenis-surat/bagian';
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
        <section className={`${kartu} !p-0 overflow-hidden`} aria-label="Daftar FAQ">
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                <div>
                    <h2 className="text-lg font-bold text-navy">Daftar FAQ</h2>
                    <p className="text-xs text-muted">Urutan di bawah mengikuti tampilan pada halaman publik.</p>
                </div>
                {daftar.length > 1 && <span className="inline-flex items-center gap-1.5 rounded-lg bg-soft px-3 py-1.5 text-xs font-semibold text-primary-dark"><ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />Seret pegangan untuk mengubah urutan</span>}
            </div>
            {daftar.length === 0 ? (
                <EmptyState ikon={MessageCircleQuestion} judul="Belum ada FAQ" deskripsi="Tambahkan pertanyaan pertama untuk halaman publik."
                    aksi={<Link href={`${URL_FAQ}/tambah`} className={biru}><Plus className="h-4 w-4" />Tambah FAQ</Link>} />
            ) : (
                <ul className="border-t border-line">
                    {daftar.map((f, i) => (
                        <li key={f.id} draggable onDragStart={() => setAsal(i)} onDragOver={(e) => e.preventDefault()} onDrop={() => taruh(i)} onDragEnd={() => setAsal(null)}
                            className={`flex items-center gap-4 border-b border-line px-5 py-4 last:border-b-0 ${asal === i ? 'opacity-50' : ''}`}>
                            <span className="flex shrink-0 items-center gap-2 text-xs font-bold text-body">
                                <GripVertical className="h-4 w-4 cursor-grab text-muted" aria-label="Pegangan seret" />
                                <span className="grid h-8 w-9 place-items-center rounded-lg bg-surface">{String(i + 1).padStart(2, '0')}</span>
                            </span>
                            <div className="min-w-0 flex-1">
                                <p className="font-bold text-navy">{f.pertanyaan}</p>
                                <p className="line-clamp-2 text-[13px] text-muted">{f.jawaban}</p>
                            </div>
                            <StatusFaq tampil={f.tampil} />
                            <div className="flex shrink-0 gap-2">
                                <Link href={`${URL_FAQ}/${f.id}/edit`} aria-label="Edit FAQ" className={`${putih} !px-3`}><Pencil className="h-4 w-4" /></Link>
                                <button type="button" aria-label="Hapus FAQ" onClick={() => hapus(f)} className={`${putih} !px-3 text-alert`}><Trash2 className="h-4 w-4" /></button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
            <p className="border-t border-line px-5 py-3 text-xs text-muted">Menampilkan {daftar.length} pertanyaan</p>
        </section>
    );
}