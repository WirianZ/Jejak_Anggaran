import { useEffect } from 'react';

// Menutup panel (dropdown) saat klik di luar atau tekan Esc. Esc mengembalikan fokus ke tombol pembukanya.
export default function useDismiss(open, ref, onClose, tombolRef) {
    useEffect(() => {
        if (!open) return;
        const onPointer = (e) => {
            if (ref.current && !ref.current.contains(e.target)) onClose();
        };
        const onKey = (e) => {
            if (e.key === 'Escape') {
                onClose();
                tombolRef?.current?.focus();
            }
        };
        document.addEventListener('pointerdown', onPointer);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('pointerdown', onPointer);
            document.removeEventListener('keydown', onKey);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open]);
}