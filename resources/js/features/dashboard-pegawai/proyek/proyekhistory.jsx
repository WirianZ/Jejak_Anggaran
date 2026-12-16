import { History } from 'lucide-react';
import EmptyState from '../../../components/ui/emptystate';
import { ambilInisial } from '../shared/format';
import { waktuIndo } from './proyekformat';

// Tab Riwayat: jejak perubahan proyek, terbaru di atas.
export default function ProyekHistory({ riwayat }) {
    const urut = [...riwayat].sort((a, b) => b.waktu.localeCompare(a.waktu));

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <h2 className="text-sm font-bold tracking-tight text-slate-900">Riwayat perubahan</h2>
            {urut.length === 0 ? (
                <EmptyState ikon={History} judul="Belum ada riwayat" deskripsi="Perubahan data proyek akan tercatat di sini." />
            ) : (
                <ol className="mt-4 space-y-0">
                    {urut.map((r, i) => (
                        <li key={r.id} className="relative flex gap-3.5 pb-5 last:pb-0">
                            {i < urut.length - 1 && <span className="absolute left-[15px] top-8 h-[calc(100%-2rem)] w-px bg-slate-200" aria-hidden="true" />}
                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-blue-100 bg-blue-50 text-[11px] font-bold text-blue-600" aria-hidden="true">{ambilInisial(r.oleh)}</span>
                            <div className="min-w-0 flex-1">
                                <p className="text-xs font-bold text-slate-900 sm:text-[13px]">{r.aksi}</p>
                                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{r.detail}</p>
                                <p className="mt-1 text-[11px] text-slate-400">{r.oleh} · <time dateTime={r.waktu}>{waktuIndo(r.waktu)}</time></p>
                            </div>
                        </li>
                    ))}
                </ol>
            )}
        </section>
    );
}
