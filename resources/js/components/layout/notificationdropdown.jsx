import { useRef, useState } from 'react';
import { Link } from '@inertiajs/react';
import { Bell, BellOff } from 'lucide-react';
import useDismiss from '../ui/usedismiss';

// Lonceng notifikasi. `notifikasi`: [{ id, judul, waktu, dibaca, href? }].
// Bila `href` ada, item menjadi tautan ke halaman terkait. Status "dibaca" hanya di layar.
export default function NotificationDropdown({ notifikasi, contoh = false }) {
    const [buka, setBuka] = useState(false);
    const [dibaca, setDibaca] = useState(() => new Set(notifikasi.filter((n) => n.dibaca).map((n) => n.id)));
    const ref = useRef(null);
    const tombol = useRef(null);
    useDismiss(buka, ref, () => setBuka(false), tombol);

    const belum = notifikasi.filter((n) => !dibaca.has(n.id)).length;

    return (
        <div ref={ref} className="relative">
            <button
                ref={tombol}
                type="button"
                onClick={() => setBuka((v) => !v)}
                aria-expanded={buka}
                aria-controls="panel-notifikasi"
                aria-label={belum ? `Notifikasi, ${belum} belum dibaca` : 'Notifikasi'}
                className="relative grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/40"
            >
                <Bell className="h-[18px] w-[18px]" aria-hidden="true" />
                {belum > 0 && (
                    <span className="absolute -right-1 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-rose-600 px-1 text-[10px] font-bold text-white ring-2 ring-white" aria-hidden="true">
                        {belum}
                    </span>
                )}
            </button>

            {buka && (
                <div id="panel-notifikasi" className="absolute right-0 top-[calc(100%+8px)] z-40 w-[min(20rem,calc(100vw-2rem))] rounded-2xl border border-slate-200 bg-white shadow-lg shadow-slate-900/10">
                    <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
                        <p className="text-sm font-bold text-navy">
                            Notifikasi {contoh && <span className="ml-1 rounded-full bg-surface px-2 py-0.5 text-[10px] font-semibold text-muted ring-1 ring-line">Data contoh</span>}
                        </p>
                        <button
                            type="button"
                            disabled={belum === 0}
                            onClick={() => setDibaca(new Set(notifikasi.map((n) => n.id)))}
                            className="rounded-md text-xs font-semibold text-cta hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:text-[#94A3B8] disabled:no-underline"
                        >
                            Tandai semua dibaca
                        </button>
                    </div>
                    {notifikasi.length ? (
                        <ul className="max-h-72 divide-y divide-line overflow-y-auto">
                            {notifikasi.map((n) => {
                                const isi = (
                                    <>
                                        <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${dibaca.has(n.id) ? 'bg-transparent' : 'bg-cta'}`} aria-hidden="true" />
                                        <span className="min-w-0">
                                            <span className={`block text-[13px] leading-snug ${dibaca.has(n.id) ? 'text-body' : 'font-semibold text-navy'}`}>{n.judul}</span>
                                            <span className="mt-0.5 block text-xs text-muted">{n.waktu}</span>
                                        </span>
                                    </>
                                );
                                return (
                                    <li key={n.id}>
                                        {n.href ? (
                                            <Link href={n.href} onClick={() => setBuka(false)} className="flex gap-3 px-4 py-3 hover:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary">
                                                {isi}
                                            </Link>
                                        ) : (
                                            <div className="flex gap-3 px-4 py-3">{isi}</div>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    ) : (
                        <div className="flex flex-col items-center px-4 py-8 text-center text-sm text-muted">
                            <BellOff className="mb-2 h-6 w-6" aria-hidden="true" />
                            Tidak ada pengajuan yang menunggu.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}