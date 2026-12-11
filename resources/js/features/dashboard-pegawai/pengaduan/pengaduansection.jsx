import { useState } from 'react';
import { Archive, Inbox } from 'lucide-react';
import Dialog from '../../../components/ui/dialog';
import ToastStack, { useToast } from '../../../components/ui/toast';
import usePengaduan from './usepengaduan';
import PengaduanStats from './pengaduanstats';
import ComplaintTable from './complainttable';
import ComplaintDetail from './complaintdetail';
import ReplyForm from './replyform';
import RejectionForm from './rejectionform';
import ArchiveConfirmation from './archiveconfirmation';

// Orkestrator halaman: daftar aktif/arsip, detail, modal, dan notifikasi.
export default function PengaduanSection({ awal, namaPegawai, contoh }) {
    const { daftar, kirimTanggapan, tolakLaporan, arsipkan, pulihkan } = usePengaduan(awal, namaPegawai);
    const { toasts, tampil, tutup } = useToast();
    const [mode, setMode] = useState('aktif');
    const [kode, setKode] = useState(null);
    const [modal, setModal] = useState(null); // 'tanggapan' | 'tolak' | 'arsip' | null

    const terpilih = kode ? daftar.find((p) => p.kode === kode) : null;
    const aktif = daftar.filter((p) => !p.diarsipkan);
    const arsip = daftar.filter((p) => p.diarsipkan);

    const lapor = (r) => { tampil(r.pesan, r.ok ? 'sukses' : 'galat'); return r.ok; };
    const tutupModal = () => setModal(null);

    const ganti = (m) => { setMode(m); setKode(null); };

    const tab = (id, label, Ikon, jumlah) => (
        <button
            key={id}
            type="button"
            aria-pressed={mode === id}
            onClick={() => ganti(id)}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${mode === id ? 'bg-white text-navy shadow-sm' : 'text-body hover:text-navy'}`}
        >
            <Ikon className="h-4 w-4" aria-hidden="true" />{label}
            <span className="rounded-full bg-surface px-1.5 text-[11px] text-body">{jumlah}</span>
        </button>
    );

    return (
        <div className="space-y-5">
            <p role="note" className="rounded-xl border border-dashed border-primary bg-soft px-4 py-2.5 text-[13px] text-body">
                <strong className="text-navy">{contoh ? 'Data contoh.' : 'Aksi belum tersambung ke server.'}</strong>{' '}
                Tanggapan, perubahan status, penolakan, dan pengarsipan hanya tersimpan di layar ini dan hilang saat halaman dimuat ulang.
            </p>

            {terpilih ? (
                <ComplaintDetail
                    pengaduan={terpilih}
                    onKembali={() => setKode(null)}
                    onTanggapi={() => setModal('tanggapan')}
                    onTolak={() => setModal('tolak')}
                    onArsip={() => setModal('arsip')}
                    onPulihkan={() => lapor(pulihkan(terpilih.kode))}
                />
            ) : (
                <>
                    <PengaduanStats semua={daftar} />
                    <div className="inline-flex gap-1 rounded-xl bg-[#E8EEF5] p-1">
                        {tab('aktif', 'Aktif', Inbox, aktif.length)}
                        {tab('arsip', 'Arsip', Archive, arsip.length)}
                    </div>
                    <ComplaintTable key={mode} daftar={mode === 'aktif' ? aktif : arsip} mode={mode} onBuka={setKode} />
                </>
            )}

            <Dialog open={modal === 'tanggapan' && !!terpilih} onClose={tutupModal} judul="Beri tanggapan" lebar="max-w-xl">
                {terpilih && <ReplyForm pengaduan={terpilih} onBatal={tutupModal} onKirim={(d) => { if (lapor(kirimTanggapan(terpilih.kode, d))) tutupModal(); }} />}
            </Dialog>
            <Dialog open={modal === 'tolak' && !!terpilih} onClose={tutupModal} judul="Tolak laporan" lebar="max-w-xl">
                {terpilih && <RejectionForm pengaduan={terpilih} namaPegawai={namaPegawai} onBatal={tutupModal} onTolak={(d) => { if (lapor(tolakLaporan(terpilih.kode, d))) tutupModal(); }} />}
            </Dialog>
            <ArchiveConfirmation
                pengaduan={modal === 'arsip' ? terpilih : null}
                onBatal={tutupModal}
                onKonfirmasi={() => { if (lapor(arsipkan(terpilih.kode))) { tutupModal(); setKode(null); } }}
            />

            <ToastStack toasts={toasts} onTutup={tutup} />
        </div>
    );
}