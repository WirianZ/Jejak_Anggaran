import { Archive } from 'lucide-react';
import Dialog from '../../../components/ui/dialog';
import { tombolSekunder, tombolUtama } from './formkolom';

// Konfirmasi arsip. Mengarsipkan TIDAK menghapus data: hanya memindahkan dari daftar aktif pegawai.
export default function ArchiveConfirmation({ pengaduan, onKonfirmasi, onBatal, memproses = false }) {
    return (
        <Dialog open={!!pengaduan} onClose={onBatal} judul="Arsipkan laporan?" lebar="max-w-md">
            {pengaduan && (
                <>
                    <div className="flex items-start gap-3">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
                            <Archive className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                            Laporan <span className="font-mono font-semibold text-blue-600">{pengaduan.kode}</span> akan dipindahkan dari daftar aktif ke arsip pegawai.
                        </p>
                    </div>
                    <ul className="mt-4 space-y-2 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 text-xs leading-relaxed text-slate-600">
                        <li>• Data laporan, tanggapan, dan riwayat status <strong className="font-semibold text-slate-900">tetap tersimpan</strong>.</li>
                        <li>• Laporan tetap bisa dibuka di tab <strong className="font-semibold text-slate-900">Arsip</strong> dan dapat dipulihkan.</li>
                        <li>• Dashboard Warga tidak berubah: pelapor tetap dapat melacak dengan kode pengaduan.</li>
                    </ul>
                    <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                        <button type="button" onClick={onBatal} disabled={memproses} className={tombolSekunder}>Batal</button>
                        <button type="button" onClick={onKonfirmasi} disabled={memproses} className={tombolUtama}>{memproses ? 'Mengarsipkan…' : 'Arsipkan'}</button>
                    </div>
                </>
            )}
        </Dialog>
    );
}
