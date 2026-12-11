import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';

// Pop-up di tengah layar (memakai <dialog> bawaan browser): judul, keterangan, tombol tutup.
// Isi hanya dipasang saat terbuka, jadi setiap dibuka form mulai dari kosong.
// children boleh berupa fungsi `(tutup) => ...` agar form bisa menutup pop-up sendiri.
export default function ModalShell({ open, onClose, judul, deskripsi, lebar = 'max-w-[520px]', children }) {
    const ref = useRef(null);
    const idJudul = useId();
    const tutup = () => ref.current?.close();

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    // Kunci scroll halaman di belakang pop-up.
    useEffect(() => {
        document.documentElement.style.overflow = open ? 'hidden' : '';
        return () => {
            document.documentElement.style.overflow = '';
        };
    }, [open]);

    return (
        <dialog
            ref={ref}
            onClose={(e) => e.target === e.currentTarget && onClose()}
            onClick={(e) => e.target === ref.current && tutup()}
            aria-labelledby={idJudul}
            className={`m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] ${lebar} overflow-y-auto rounded-3xl border border-line bg-white p-0 text-navy shadow-[0_30px_70px_-24px_rgba(24,50,75,0.5)] backdrop:bg-navy/50`}
        >
            {open && (
                <div className="p-5 sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <h2 id={idJudul} className="text-xl font-extrabold tracking-[-0.02em]">{judul}</h2>
                            {deskripsi && <p className="mt-1.5 text-[13px] leading-relaxed text-body">{deskripsi}</p>}
                        </div>
                        <button
                            type="button"
                            onClick={tutup}
                            aria-label="Tutup"
                            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line text-navy transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary"
                        >
                            <X className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                        </button>
                    </div>
                    <div className="mt-5">{typeof children === 'function' ? children(tutup) : children}</div>
                </div>
            )}
        </dialog>
    );
}
