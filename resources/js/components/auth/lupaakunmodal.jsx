import { useEffect, useRef } from 'react';

// Pop-up informasi "Lupa akun": tidak ada layanan dari rumah, warga diarahkan ke kantor desa.
export default function LupaAkunModal({ open, onClose }) {
    const ref = useRef(null);

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    return (
        <dialog
            ref={ref}
            // Penting: onClose milik <dialog> bersarang ikut naik ke <dialog> induk, jadi cek target.
            onClose={(e) => e.target === e.currentTarget && onClose()}
            onClick={(e) => e.target === ref.current && ref.current.close()}
            aria-labelledby="lupa-judul"
            className="m-auto w-[calc(100%-2rem)] max-w-[420px] rounded-3xl border border-edge bg-white p-7 text-navy shadow-[0_30px_70px_-24px_rgba(24,50,75,0.5)] backdrop:bg-navy/50 sm:p-8"
        >
            <span className="grid h-12 w-12 place-items-center rounded-full bg-soft text-primary-dark">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 20V9l8-5 8 5v11" />
                    <path d="M9 20v-6h6v6M3 20h18" />
                </svg>
            </span>

            <h2 id="lupa-judul" className="mt-5 text-2xl font-bold tracking-[-0.02em]">Lupa akun?</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-body">
                Kami tidak menyediakan pemulihan akun dari rumah. Silakan datang langsung ke kantor desa dan temui petugas untuk mengurus akun Anda.
            </p>
            <p className="mt-3 rounded-xl bg-canvas px-4 py-3 text-[14px] leading-relaxed text-muted">
                Bawa KTP asli agar petugas dapat memverifikasi identitas Anda.
            </p>

            <button
                type="button"
                onClick={() => ref.current?.close()}
                className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-xl border border-cta bg-cta text-base font-semibold text-white transition-colors hover:border-cta-hover hover:bg-cta-hover focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2"
            >
                Mengerti
            </button>
        </dialog>
    );
}