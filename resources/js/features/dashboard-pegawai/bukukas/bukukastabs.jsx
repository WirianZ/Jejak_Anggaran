import { useRef } from 'react';

export const TAB_BUKU_KAS = [
    { id: 'kas', label: 'Kas Desa' },
    { id: 'alokasi', label: 'Alokasi Anggaran' },
    { id: 'pendapatan', label: 'Sumber Pendapatan' },
];

// Tab WAI-ARIA: tombol panah kiri/kanan memindahkan tab.
export default function BukuKasTabs({ aktif, onPilih }) {
    const refs = useRef({});
    const tekan = (e, i) => {
        const arah = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!arah) return;
        e.preventDefault();
        const berikut = TAB_BUKU_KAS[(i + arah + TAB_BUKU_KAS.length) % TAB_BUKU_KAS.length];
        onPilih(berikut.id);
        refs.current[berikut.id]?.focus();
    };
    return (
        <div className="-mx-3.5 overflow-x-auto px-3.5 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div role="tablist" aria-label="Bagian Buku Kas" className="inline-flex w-max gap-1 rounded-2xl border border-slate-200 bg-white p-1 shadow-xs">
                {TAB_BUKU_KAS.map((t, i) => {
                    const on = aktif === t.id;
                    return (
                        <button
                            key={t.id}
                            ref={(el) => (refs.current[t.id] = el)}
                            id={`tab-${t.id}`}
                            type="button"
                            role="tab"
                            aria-selected={on}
                            aria-controls={`panel-${t.id}`}
                            tabIndex={on ? 0 : -1}
                            onClick={() => onPilih(t.id)}
                            onKeyDown={(e) => tekan(e, i)}
                            className={`inline-flex h-9 items-center whitespace-nowrap rounded-xl px-4 text-xs font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30 ${
                                on
                                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/20'
                                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                            }`}
                        >
                            {t.label}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
