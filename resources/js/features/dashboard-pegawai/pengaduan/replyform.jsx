import { useState } from 'react';
import { Send } from 'lucide-react';
import Select2 from '../../../components/ui/select2';
import StatusBadge, { STATUS_PENGADUAN, TRANSISI } from '../shared/pengaduanstatus';
import FormKolom, { kelasInput, tombolSekunder, tombolUtama } from './formkolom';

const MAKS = 1000;

// Form tanggapan pegawai. Tanggapan dikirim ke pelapor; status boleh diperbarui sekaligus
// (isi tanggapan menjadi keterangan di riwayat). Isi laporan asli warga tidak bisa diubah dari sini.
export default function ReplyForm({ pengaduan, onKirim, onBatal, memproses = false }) {
    const [isi, setIsi] = useState('');
    const [statusBaru, setStatusBaru] = useState('');
    const [galat, setGalat] = useState('');

    const pilihan = TRANSISI[pengaduan.status];

    const kirim = (e) => {
        e.preventDefault();
        if (isi.trim().length < 10) return setGalat('Tanggapan minimal 10 karakter agar jelas bagi pelapor.');
        setGalat('');
        onKirim({ isi, statusBaru });
    };

    return (
        <form onSubmit={kirim} noValidate className="space-y-4">
            <p className="text-sm text-body">
                Tanggapan untuk <span className="font-mono font-semibold text-cta">{pengaduan.kode}</span>. Pelapor dapat melihat tanggapan ini di Dashboard Warga.
            </p>

            <FormKolom id="tanggapan" label="Tanggapan" galat={galat} petunjuk={`${isi.length}/${MAKS} karakter`}>
                <textarea
                    id="tanggapan"
                    rows={5}
                    maxLength={MAKS}
                    value={isi}
                    onChange={(e) => setIsi(e.target.value)}
                    aria-invalid={galat ? 'true' : undefined}
                    aria-describedby={galat ? 'tanggapan-galat' : 'tanggapan-petunjuk'}
                    placeholder="Tulis tanggapan atau tindak lanjut yang sudah dilakukan…"
                    className={`${kelasInput(galat)} resize-y`}
                />
            </FormKolom>

            <FormKolom
                id="status-baru"
                label="Perbarui status (opsional)"
                petunjuk={statusBaru ? 'Isi tanggapan di atas dicatat sebagai keterangan perubahan status.' : 'Biarkan bila status tidak berubah.'}
            >
                <Select2
                    id="status-baru"
                    value={statusBaru}
                    onChange={setStatusBaru}
                    options={[
                        { value: '', label: `Tidak ubah status (tetap ${STATUS_PENGADUAN[pengaduan.status].label})` },
                        ...pilihan.map((s) => ({ value: s, label: STATUS_PENGADUAN[s].label })),
                    ]}
                    placeholder={`Tidak ubah status (tetap ${STATUS_PENGADUAN[pengaduan.status].label})`}
                    size="lg"
                    triggerClassName="bg-white"
                />
            </FormKolom>

            {statusBaru && (
                <p className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
                    Status akan berubah dari <StatusBadge status={pengaduan.status} /> menjadi <StatusBadge status={statusBaru} />
                </p>
            )}

            <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
                <button type="button" onClick={onBatal} disabled={memproses} className={tombolSekunder}>Batal</button>
                <button type="submit" disabled={memproses} className={tombolUtama}>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {memproses ? 'Mengirim…' : 'Kirim Tanggapan'}
                </button>
            </div>
        </form>
    );
}
