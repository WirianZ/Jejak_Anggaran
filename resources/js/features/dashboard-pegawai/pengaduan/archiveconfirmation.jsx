import { Archive } from 'lucide-react';
import Dialog from '../../../components/ui/dialog';
import { tombolSekunder, tombolUtama } from './formkolom';

// Konfirmasi arsip. Mengarsipkan TIDAK menghapus data: hanya memindahkan dari daftar aktif pegawai.
export default function ArchiveConfirmation({ pengaduan, onKonfirmasi, onBatal }) {
    return (
        <Dialog open={!!pengaduan} onClose={onBatal} judul="Arsipkan laporan?" lebar="max-w-md">
            {pengaduan && (
                <>
                    <div className="flex items-start gap-3">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-soft text-cta"><Archive className="h-5 w-5" aria-hidden="true" /></span>
                        <p className="text-sm leading-relaxed text-body">
                            Laporan <span className="font-mono font-semibold text-cta">{pengaduan.kode}</span> akan dipindahkan dari daftar aktif ke arsip pegawai.
                        </p>
                    </div>
                    <ul className="mt-4 space-y-2 rounded-xl bg-surface p-4 text-[13px] leading-relaxed text-body">
                        <li>• Data laporan, tanggapan, dan riwayat status <strong className="text-navy">tetap tersimpan</strong>.</li>
                        <li>• Laporan tetap bisa dibuka di tab <strong className="text-navy">Arsip</strong> dan dapat dipulihkan.</li>
                        <li>• Dashboard Warga tidak berubah: pelapor tetap dapat melacak dengan kode pengaduan.</li>
                    </ul>
                    <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                        <button type="button" onClick={onBatal} className={tombolSekunder}>Batal</button>
                        <button type="button" onClick={onKonfirmasi} className={tombolUtama}>Arsipkan</button>
                    </div>
                </>
            )}
        </Dialog>
    );
}