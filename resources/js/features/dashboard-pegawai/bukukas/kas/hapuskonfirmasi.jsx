import { TriangleAlert } from 'lucide-react';
import Dialog from '../../../../components/ui/dialog';
import { JenisBadge } from './kastable';
import { rupiah, tanggalIndo } from '../../shared/bukukasformat';
import { tombolSekunder } from '../../pengaduan/formkolom';

// Konfirmasi sebelum menghapus transaksi. Terbuka saat `trx` terisi.
export default function HapusKonfirmasi({ trx, onKonfirmasi, onBatal }) {
    return (
        <Dialog open={!!trx} onClose={onBatal} judul="Hapus transaksi?">
            {trx && (
                <div className="space-y-4">
                    <p className="flex items-start gap-3 rounded-xl border border-[#F3CBD1] bg-[#FDF3F4] p-3.5 text-[13px] leading-relaxed text-[#7F2F3A]">
                        <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        Transaksi akan dihapus dari Buku Kas dan angka saldo, anggaran, serta pendapatan ikut dihitung ulang.
                    </p>
                    <div className="rounded-xl bg-surface p-3.5 text-sm">
                        <p className="font-mono text-xs font-semibold text-cta">{trx.id}</p>
                        <p className="mt-1 font-semibold text-navy">{trx.nama}</p>
                        <p className="mt-0.5 text-xs text-muted">{tanggalIndo(trx.tanggal)} · <JenisBadge jenis={trx.jenis} /></p>
                        <p className="mt-1.5 font-bold text-navy">{rupiah(trx.jumlah)}</p>
                    </div>
                    <div className="flex justify-end gap-2">
                        <button type="button" onClick={onBatal} className={tombolSekunder}>Batal</button>
                        <button type="button" onClick={onKonfirmasi} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-alert bg-alert px-5 text-sm font-semibold text-white transition-colors hover:brightness-95 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-alert/40">Ya, hapus transaksi</button>
                    </div>
                </div>
            )}
        </Dialog>
    );
}
