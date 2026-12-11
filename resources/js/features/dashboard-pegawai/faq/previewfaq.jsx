import Dialog from '../../../components/ui/dialog';

export default function PreviewFaq({ open, onClose, faq }) {
    const tampil = faq.filter((f) => f.tampil);
    return (
        <Dialog open={open} onClose={onClose} judul="FAQ Preview" lebar="max-w-xl">
            <p className="mb-3 text-xs text-muted">Seperti yang dilihat warga: hanya FAQ berstatus tampil.</p>
            <div className="space-y-2">
                {tampil.map((f) => (
                    <details key={f.id} className="rounded-xl border border-line px-4 py-3 text-sm">
                        <summary className="cursor-pointer font-semibold text-navy">{f.pertanyaan}</summary>
                        <p className="mt-2 text-body">{f.jawaban}</p>
                    </details>
                ))}
                {!tampil.length && <p className="text-sm text-muted">Belum ada FAQ yang tampil.</p>}
            </div>
        </Dialog>
    );
}