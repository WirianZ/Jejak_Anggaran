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
        <div role="tablist" aria-label="Bagian Buku Kas" className="inline-flex max-w-full gap-1 overflow-x-auto rounded-xl bg-[#E8EEF5] p-1">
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
                        className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${on ? 'bg-white text-navy shadow-sm' : 'text-body hover:text-navy'}`}
                    >
                        {t.label}
                    </button>
                );
            })}
        </div>
    );
}
