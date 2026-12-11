import { ExternalLink } from 'lucide-react';
import Dialog from '../../../components/ui/dialog';
import { tombolPutih } from './gaya';

// Pratinjau PDF surat di dalam dialog. Alamat PDF datang dari server (pengajuan.surat.pdfUrl).
export default function PreviewSurat({ open, onClose, url, nomor }) {
    return (
        <Dialog open={open} onClose={onClose} judul={`Preview surat ${nomor ?? ''}`.trim()} lebar="max-w-4xl">
            <div className="space-y-4">
                <iframe src={url} title="Preview surat" className="h-[68vh] w-full rounded-xl border border-line bg-surface" />
                <div className="flex justify-end">
                    <a href={url} target="_blank" rel="noopener noreferrer" className={`${tombolPutih} !w-auto`}>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        Buka di tab baru
                    </a>
                </div>
            </div>
        </Dialog>
    );
}
