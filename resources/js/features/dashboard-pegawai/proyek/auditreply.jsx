import { useState } from 'react';
import { Send } from 'lucide-react';
import Dialog from '../../../components/ui/dialog';
import FormKolom, { kelasInput, tombolSekunder, tombolUtama } from '../pengaduan/formkolom';
import { AuditStatusBadge, STATUS_AUDIT, TRANSISI_AUDIT } from './proyekstatus';

const MAKS = 800;

// Form tanggapan pegawai + (opsional) pengubahan status. Bila status berubah, pegawai diminta
// mengonfirmasi dulu karena perubahan tercatat di riwayat tanggapan dan riwayat proyek.
// onKirim({ isi, statusBaru }) mengembalikan { ok, pesan }.
export default function AuditReply({ laporan: a, onKirim }) {
    const [isi, setIsi] = useState('');
    const [statusBaru, setStatusBaru] = useState('');
    const [galat, setGalat] = useState('');
    const [konfirmasi, setKonfirmasi] = useState(false);

    const pilihan = TRANSISI_AUDIT[a.status];
    if (pilihan.length === 0) {
        return (
            <p role="note" className="rounded-xl bg-surface px-4 py-3 text-[13px] leading-relaxed text-body">
                Laporan berstatus <strong className="text-navy">{STATUS_AUDIT[a.status].label}</strong> sudah final, jadi tidak bisa ditanggapi lagi.
            </p>
        );
    }

    const kirim = () => {
        const r = onKirim({ isi, statusBaru });
        if (r.ok) {
            setIsi('');
            setStatusBaru('');
            setGalat('');
        } else {
            setGalat(r.pesan);
        }
        setKonfirmasi(false);
    };

    const periksa = (e) => {
        e.preventDefault();
        if (isi.trim().length < 10) return setGalat('Tanggapan minimal 10 karakter agar jelas bagi pelapor.');
        setGalat('');
        return statusBaru ? setKonfirmasi(true) : kirim();
    };

    return (
        <form onSubmit={periksa} noValidate className="space-y-4">
            <FormKolom id="tanggapan-audit" label="Tanggapan pegawai" galat={galat} petunjuk={`${isi.length}/${MAKS} karakter. Tanggapan terlihat oleh pelapor.`}>
                <textarea id="tanggapan-audit" rows={4} maxLength={MAKS} value={isi} onChange={(e) => setIsi(e.target.value)} aria-invalid={galat ? 'true' : undefined} placeholder="Tulis tanggapan atau tindak lanjut yang sudah dilakukan…" className={`${kelasInput(galat)} resize-y`} />
            </FormKolom>

            <FormKolom id="status-audit" label="Ubah status (opsional)" petunjuk={statusBaru ? undefined : 'Biarkan bila status tidak berubah.'}>
                <select id="status-audit" value={statusBaru} onChange={(e) => setStatusBaru(e.target.value)} className={`${kelasInput(false)} h-11`}>
                    <option value="">Tidak ubah status (tetap {STATUS_AUDIT[a.status].label})</option>
                    {pilihan.map((s) => <option key={s} value={s}>{STATUS_AUDIT[s].label}</option>)}
                </select>
            </FormKolom>

            <div className="flex justify-end">
                <button type="submit" disabled={!isi.trim()} className={tombolUtama}>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Kirim Tanggapan
                </button>
            </div>

            <Dialog open={konfirmasi} onClose={() => setKonfirmasi(false)} judul="Ubah status laporan?" lebar="max-w-md">
                <p className="flex flex-wrap items-center gap-2 text-sm text-body">
                    Status akan berubah dari <AuditStatusBadge status={a.status} /> menjadi {statusBaru && <AuditStatusBadge status={statusBaru} />}
                </p>
                <p className="mt-3 rounded-xl bg-surface p-3.5 text-[13px] leading-relaxed text-body">
                    {TRANSISI_AUDIT[statusBaru]?.length === 0 ? 'Status ini bersifat final: laporan tidak bisa ditanggapi atau diubah lagi. ' : ''}
                    Pelapor akan melihat perubahan ini dan tanggapan Anda.
                </p>
                <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                    <button type="button" onClick={() => setKonfirmasi(false)} className={tombolSekunder}>Periksa lagi</button>
                    <button type="button" onClick={kirim} className={tombolUtama}>Ya, ubah status</button>
                </div>
            </Dialog>
        </form>
    );
}
