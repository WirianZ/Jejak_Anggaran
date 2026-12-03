import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import ReportForm from './reportform';

// Pop-up di tengah layar (memakai <dialog> bawaan browser, seperti LupaAkunModal).
// Isi form hanya dipasang saat terbuka, jadi setiap dibuka form selalu mulai dari kosong.
export default function ReportModal({ open, onClose, projects, initialProjectId, submitUrl }) {
    const ref = useRef(null);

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
            onClose={onClose}
            onClick={(e) => e.target === ref.current && ref.current.close()}
            aria-labelledby="laporan-judul"
            className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[480px] overflow-y-auto rounded-3xl border border-line bg-white p-0 text-navy shadow-[0_30px_70px_-24px_rgba(24,50,75,0.5)] backdrop:bg-navy/50"
        >
            {open && (
                <div className="p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <h2 id="laporan-judul" className="text-xl font-extrabold tracking-[-0.02em]">
                                Unggah Laporan Proyek
                            </h2>
                            <p className="mt-1.5 text-[13px] leading-relaxed text-body">
                                Kirim foto dan catatan kondisi proyek di sekitar Anda. Laporan diperiksa perangkat desa sebelum ditampilkan.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => ref.current?.close()}
                            aria-label="Tutup"
                            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line text-navy transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary"
                        >
                            <X className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                        </button>
                    </div>

                    <div className="mt-5">
                        <ReportForm
                            projects={projects}
                            initialProjectId={initialProjectId}
                            submitUrl={submitUrl}
                            onClose={() => ref.current?.close()}
                        />
                    </div>
                </div>
            )}
        </dialog>
    );
}