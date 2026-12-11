import { FileText } from 'lucide-react';
import Dialog from '../../../../components/ui/dialog';

// Pratinjau lampiran. Berkas yang baru diunggah tampil sungguhan (gambar); data contoh memakai tampilan pengganti.
// TODO(backend): tampilkan berkas asli dari penyimpanan server.
export default function LampiranPratinjau({ lampiran, onTutup }) {
    return (
        <Dialog open={!!lampiran} onClose={onTutup} judul={lampiran?.nama ?? 'Pratinjau lampiran'} lebar="max-w-xl">
            {lampiran && (
                lampiran.url ? (
                    <img src={lampiran.url} alt={`Pratinjau ${lampiran.nama}`} className="max-h-[65vh] w-full rounded-xl object-contain" />
                ) : (
                    <div className="grid place-items-center gap-3 rounded-xl border border-dashed border-line bg-surface px-6 py-14 text-center">
                        <span className="grid h-14 w-14 place-items-center rounded-full bg-soft text-primary-dark"><FileText className="h-7 w-7" aria-hidden="true" /></span>
                        <p className="text-sm font-semibold text-navy">{lampiran.nama}</p>
                        <p className="max-w-xs text-[13px] text-muted">Pratinjau contoh. Berkas asli ({lampiran.ukuran}) akan tampil di sini setelah penyimpanan berkas tersambung ke server.</p>
                    </div>
                )
            )}
        </Dialog>
    );
}
