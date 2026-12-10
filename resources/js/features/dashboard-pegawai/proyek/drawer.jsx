import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';

// Panel geser dari kanan (berbasis <dialog> seperti components/ui/dialog.jsx: fokus terkunci, Esc menutup).
// Dipakai untuk detail laporan audit supaya pegawai tidak kehilangan konteks halaman proyek.
export default function Drawer({ open, onClose, judul, subjudul, children, lebar = 'max-w-xl' }) {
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
            onClose={(e) => e.target === e.currentTarget && onClose()}
            onClick={(e) => e.target === ref.current && ref.current.close()}
            aria-labelledby={id}
            className={`m-0 ml-auto h-dvh max-h-none w-full ${lebar} rounded-none border-l border-line bg-white p-0 text-navy shadow-[-24px_0_60px_-24px_rgba(24,50,75,0.45)] backdrop:bg-navy/50`}
        >
            <div className="flex h-full flex-col">
                <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
                    <div className="min-w-0">
                        <h2 id={id} className="text-lg font-bold leading-snug tracking-[-0.01em]">{judul}</h2>
                        {subjudul && <p className="mt-0.5 text-[13px] text-muted">{subjudul}</p>}
                    </div>
                    <button type="button" onClick={() => ref.current?.close()} aria-label="Tutup" className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-body transition-colors hover:bg-surface hover:text-navy focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary">
                        <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                </div>
                <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6">{open && children}</div>
            </div>
        </dialog>
    );
}
