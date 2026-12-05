import Dialog from '../../../components/ui/dialog';
import SuratStatusBadge from '../shared/suratstatus';
import { tanggalIndo } from '../shared/format';

// Ringkasan satu pengajuan. Tindakan (verifikasi, perbaikan, tolak, setujui) ada di Manajemen Surat.
export default function RequestDetail({ pengajuan, onTutup }) {
    return (
        <Dialog open={!!pengajuan} onClose={onTutup} judul="Detail Pengajuan">
            {pengajuan && (
                <>
                    <dl className="grid grid-cols-[110px_1fr] gap-x-4 gap-y-3 text-sm">
                        <dt className="text-muted">Nomor</dt>
                        <dd className="font-mono font-semibold text-cta">{pengajuan.nomor}</dd>
                        <dt className="text-muted">Pemohon</dt>
                        <dd className="font-semibold text-navy">{pengajuan.pemohon}</dd>
                        <dt className="text-muted">Jenis surat</dt>
                        <dd className="font-medium text-body">{pengajuan.jenis}</dd>
                        <dt className="text-muted">Diajukan</dt>
                        <dd className="font-medium text-body">{tanggalIndo(pengajuan.tanggal)}</dd>
                        <dt className="text-muted">Status</dt>
                        <dd><SuratStatusBadge status={pengajuan.status} /></dd>
                    </dl>
                    <p className="mt-5 rounded-xl bg-surface px-4 py-3 text-[13px] leading-relaxed text-muted">
                        Memeriksa lampiran dan memproses pengajuan akan tersedia di halaman Manajemen Surat.
                    </p>
                    <button
                        type="button"
                        onClick={onTutup}
                        className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-xl border border-edge bg-white text-sm font-semibold text-navy transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary"
                    >
                        Tutup
                    </button>
                </>
            )}
        </Dialog>
    );
}
