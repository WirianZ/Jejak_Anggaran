import { useRef } from 'react';

// Tab detail proyek (WAI-ARIA tabs): tombol panah kiri/kanan, Home, dan End berpindah antar tab.
// tabs: [{ id, label, jumlah?, perhatian? }]. Isi panel dirender halaman dengan role="tabpanel" id={`panel-${id}`}.
export default function ProyekTabs({ tabs, aktif, onUbah }) {
    const daftar = useRef(null);

    const tekan = (e, i) => {
        const peta = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
        if (!(e.key in peta)) return;
        e.preventDefault();
        const tujuan = (peta[e.key] + tabs.length) % tabs.length;
        onUbah(tabs[tujuan].id);
        daftar.current?.querySelectorAll('[role="tab"]')[tujuan]?.focus();
    };

    return (
        <div className="-mx-3.5 overflow-x-auto px-3.5 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div ref={daftar} role="tablist" aria-label="Bagian detail proyek" className="inline-flex w-max gap-1 rounded-2xl border border-slate-200 bg-white p-1 shadow-xs">
                {tabs.map((t, i) => {
                    const on = t.id === aktif;
                    return (
                        <button
                            key={t.id}
                            type="button"
                            role="tab"
                            id={`tab-${t.id}`}
                            aria-selected={on}
                            aria-controls={`panel-${t.id}`}
                            tabIndex={on ? 0 : -1}
                            onClick={() => onUbah(t.id)}
                            onKeyDown={(e) => tekan(e, i)}
                            className={`inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-xl px-3.5 text-xs font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30 ${
                                on
                                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/20'
                                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                            }`}
                        >
                            <span>{t.label}</span>
                            {typeof t.jumlah === 'number' && (
                                <span
                                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none tabular-nums ${
                                        on
                                            ? 'bg-white/20 text-white'
                                            : t.perhatian
                                            ? 'bg-rose-600 text-white'
                                            : 'bg-slate-100 text-slate-500'
                                    }`}
                                >
                                    {t.jumlah}
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
