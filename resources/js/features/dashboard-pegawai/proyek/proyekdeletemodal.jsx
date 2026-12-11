import { Trash2 } from 'lucide-react';
import Dialog from '../../../components/ui/dialog';
import { tombolSekunder } from '../pengaduan/formkolom';

// Konfirmasi hapus proyek. Penghapusan di sini hanya berlaku selama sesi layar (lihat proyekstore.js).
export default function ProyekDeleteModal({ proyek, onKonfirmasi, onBatal }) {
    return (
        <Dialog open={!!proyek} onClose={onBatal} judul="Hapus proyek?" lebar="max-w-md">
            {proyek && (
                <>
                    <div className="flex items-start gap-3">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#FEE2E2] text-[#991B1B]"><Trash2 className="h-5 w-5" aria-hidden="true" /></span>
                        <p className="text-sm leading-relaxed text-body">
                            Proyek <strong className="text-navy">{proyek.nama}</strong> akan dihapus dari daftar.
                        </p>
                    </div>
                    <ul className="mt-4 space-y-2 rounded-xl bg-surface p-4 text-[13px] leading-relaxed text-body">
                        <li>• {proyek.dokumentasi.length} foto dokumentasi dan {proyek.dokumen.length} dokumen ikut terhapus.</li>
                        <li>• {proyek.audit.length} laporan audit warga beserta tanggapannya ikut terhapus.</li>
                        <li>• Tindakan ini <strong className="text-navy">tidak dapat dibatalkan</strong>.</li>
                    </ul>
                    <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                        <button type="button" onClick={onBatal} className={tombolSekunder}>Batal</button>
                        <button type="button" onClick={onKonfirmasi} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-alert bg-alert px-5 text-sm font-semibold text-white transition-colors hover:brightness-95 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-alert/40 focus-visible:ring-offset-2">
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                            Ya, hapus proyek
                        </button>
                    </div>
                </>
            )}
        </Dialog>
    );
}
