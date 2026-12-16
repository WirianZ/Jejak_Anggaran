import { ChevronDown } from 'lucide-react';
import Dialog from '../../../components/ui/dialog';

export default function PreviewFaq({ open, onClose, faq }) {
    const tampil = faq.filter((f) => f.tampil);
    return (
        <Dialog open={open} onClose={onClose} judul="Pratinjau FAQ Publik" lebar="max-w-xl">
            <p className="mb-3.5 text-xs text-slate-500">Tampilan seperti yang dilihat warga: hanya FAQ berstatus tampil.</p>
            <div className="max-h-[60vh] space-y-2 overflow-y-auto pr-0.5">
                {tampil.map((f) => (
                    <details key={f.id} className="group rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-xs transition-colors open:border-blue-200 open:bg-white sm:text-[13px]">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-slate-900">
                            <span>{f.pertanyaan}</span>
                            <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-open:rotate-180 group-open:text-blue-600" aria-hidden="true" />
                        </summary>
                        <p className="mt-2.5 border-t border-slate-100 pt-2.5 leading-relaxed text-slate-600">{f.jawaban}</p>
                    </details>
                ))}
                {!tampil.length && (
                    <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-8 text-center text-xs text-slate-500">
                        Belum ada FAQ yang berstatus tampil.
                    </p>
                )}
            </div>
        </Dialog>
    );
}
