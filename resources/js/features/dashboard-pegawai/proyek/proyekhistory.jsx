import { History } from 'lucide-react';
import EmptyState from '../../../components/ui/emptystate';
import { ambilInisial } from '../shared/format';
import { waktuIndo } from './proyekformat';

// Tab Riwayat: jejak perubahan proyek, terbaru di atas.
export default function ProyekHistory({ riwayat }) {
    const urut = [...riwayat].sort((a, b) => b.waktu.localeCompare(a.waktu));

    return (
        <section className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-base font-bold text-navy">Riwayat perubahan</h2>
            {urut.length === 0 ? (
                <EmptyState ikon={History} judul="Belum ada riwayat" deskripsi="Perubahan data proyek akan tercatat di sini." />
            ) : (
                <ol className="mt-5 space-y-0">
                    {urut.map((r, i) => (
                        <li key={r.id} className="relative flex gap-4 pb-6 last:pb-0">
                            {i < urut.length - 1 && <span className="absolute left-[17px] top-9 h-[calc(100%-2.25rem)] w-px bg-line" aria-hidden="true" />}
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-soft text-xs font-bold text-cta" aria-hidden="true">{ambilInisial(r.oleh)}</span>
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold text-navy">{r.aksi}</p>
                                <p className="mt-0.5 text-sm leading-relaxed text-body">{r.detail}</p>
                                <p className="mt-1 text-xs text-muted">{r.oleh} · <time dateTime={r.waktu}>{waktuIndo(r.waktu)}</time></p>
                            </div>
                        </li>
                    ))}
                </ol>
            )}
        </section>
    );
}
