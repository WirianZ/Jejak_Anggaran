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
            className="m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-[480px] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl shadow-slate-900/20 backdrop:bg-slate-900/45 backdrop:backdrop-blur-[2px] sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100%-2rem)]"
        >
            {open && (
                <div className="p-4 sm:p-6">
                    <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4 sm:gap-4">
                        <div className="min-w-0">
                            <h2 id="laporan-judul" className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
                                Unggah Laporan Proyek
                            </h2>
                            <p className="mt-1 text-xs leading-relaxed text-slate-500">
                                Kirim foto dan catatan kondisi proyek di sekitar Anda. Laporan diperiksa perangkat desa sebelum ditampilkan.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => ref.current?.close()}
                            aria-label="Tutup"
                            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/40 sm:h-8 sm:w-8"
                        >
                            <X className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                        </button>
                    </div>

                    <div className="mt-4 sm:mt-5">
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