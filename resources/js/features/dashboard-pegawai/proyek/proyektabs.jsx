import { useRef } from 'react';

// Tab detail proyek (WAI-ARIA tabs): tombol panah kiri/kanan, Home, dan End berpindah antar tab.
// tabs: [{ id, label, jumlah? }]. Isi panel dirender halaman dengan role="tabpanel" id={`panel-${id}`}.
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
        <div className="-mx-1 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div ref={daftar} role="tablist" aria-label="Bagian detail proyek" className="flex w-max gap-1 rounded-xl bg-[#E8EEF5] p-1">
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
                            className={`inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${on ? 'bg-white text-navy shadow-sm' : 'text-body hover:text-navy'}`}
                        >
                            {t.label}
                            {typeof t.jumlah === 'number' && <span className={`rounded-full px-1.5 text-[11px] ${t.perhatian ? 'bg-alert text-white' : 'bg-surface text-body'}`}>{t.jumlah}</span>}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
