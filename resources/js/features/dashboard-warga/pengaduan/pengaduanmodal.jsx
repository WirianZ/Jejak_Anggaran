import ModalShell from '../shared/modalshell';
import PengaduanForm from './pengaduanform';

export default function PengaduanModal({ open, onClose, nomorBerikut }) {
    return (
        <ModalShell open={open} onClose={onClose} lebar="max-w-[600px]" judul="Buat Pengaduan" deskripsi="Sampaikan keluhan atau temuan Anda. Pilih kategori yang paling sesuai agar cepat ditangani.">
            {(tutup) => <PengaduanForm tutup={tutup} nomorBerikut={nomorBerikut} />}
        </ModalShell>
    );
}
