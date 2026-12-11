import { useCallback, useEffect, useRef, useState } from 'react';
import { CircleCheck, CircleX, X } from 'lucide-react';

// Notifikasi singkat di pojok layar. Pakai: const { toasts, tampil, tutup } = useToast();
// tampil('Pesan', 'sukses' | 'galat'), lalu render <ToastStack toasts={toasts} onTutup={tutup} />.
export function useToast(durasi = 4500) {
    const [toasts, setToasts] = useState([]);
    const timers = useRef(new Map());

    const tutup = useCallback((id) => {
        clearTimeout(timers.current.get(id));
        timers.current.delete(id);
        setToasts((t) => t.filter((x) => x.id !== id));
    }, []);

    const tampil = useCallback(
        (pesan, jenis = 'sukses') => {
            const id = `${Date.now()}-${Math.random()}`;
            setToasts((t) => [...t, { id, pesan, jenis }]);
            timers.current.set(id, setTimeout(() => tutup(id), durasi));
        },
        [durasi, tutup],
    );

    useEffect(() => () => timers.current.forEach(clearTimeout), []);

    return { toasts, tampil, tutup };
}

export default function ToastStack({ toasts, onTutup }) {
    return (
        <div aria-live="polite" className="pointer-events-none fixed bottom-4 right-4 z-[70] flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-2">
            {toasts.map((t) => {
                const galat = t.jenis === 'galat';
                const Ikon = galat ? CircleX : CircleCheck;
                return (
                    <div key={t.id} role={galat ? 'alert' : 'status'} className="pointer-events-auto flex items-start gap-3 rounded-xl border border-line bg-white p-3.5 shadow-[0_16px_40px_-16px_rgba(24,50,75,0.4)]">
                        <Ikon className={`mt-0.5 h-5 w-5 shrink-0 ${galat ? 'text-alert' : 'text-[#15803D]'}`} aria-hidden="true" />
                        <p className="min-w-0 flex-1 text-sm font-medium leading-snug text-navy">{t.pesan}</p>
                        <button type="button" onClick={() => onTutup(t.id)} aria-label="Tutup notifikasi" className="grid h-6 w-6 shrink-0 place-items-center rounded-md text-body hover:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                            <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                    </div>
                );
            })}
        </div>
    );
}