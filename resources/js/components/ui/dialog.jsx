import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';

// Dialog umum berbasis <dialog> bawaan browser (fokus terkunci, Esc menutup).
// Dipakai untuk detail dan konfirmasi. Klik latar gelap juga menutup.
export default function Dialog({ open, onClose, judul, children, lebar = 'max-w-lg' }) {
    const ref = useRef(null);
    const id = useId();

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    return (
        <dialog
            ref={ref}
            // onClose milik <dialog> bersarang ikut naik ke induk, jadi cek target.
            onClose={(e) => e.target === e.currentTarget && onClose()}
            onClick={(e) => e.target === ref.current && ref.current.close()}
            aria-labelledby={id}
            className={`m-auto w-[calc(100%-2rem)] ${lebar} rounded-2xl border border-line bg-white p-0 text-navy shadow-[0_30px_70px_-24px_rgba(24,50,75,0.5)] backdrop:bg-navy/50`}
        >
            <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-4">
                <h2 id={id} className="text-lg font-bold tracking-[-0.01em]">{judul}</h2>
                <button
                    type="button"
                    onClick={() => ref.current?.close()}
                    aria-label="Tutup"
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-body transition-colors hover:bg-surface hover:text-navy focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary"
                >
                    <X className="h-5 w-5" aria-hidden="true" />
                </button>
            </div>
            <div className="px-6 py-5">{open && children}</div>
        </dialog>
    );
}