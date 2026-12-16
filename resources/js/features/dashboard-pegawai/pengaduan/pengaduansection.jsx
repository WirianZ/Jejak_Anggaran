import { useState } from 'react';
import { Archive, Inbox, Info } from 'lucide-react';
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
    const { daftar, memproses, kirimTanggapan, tolakLaporan, arsipkan, pulihkan } = usePengaduan(awal, namaPegawai, { server: !contoh });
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

    const tab = (id, label, Ikon, jumlah) => {
        const on = mode === id;
        return (
            <button
                key={id}
                type="button"
                aria-pressed={on}
                onClick={() => ganti(id)}
                className={`inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl px-4 text-xs font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30 sm:h-9 sm:flex-initial ${
                    on
                        ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/20'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
            >
                <Ikon className={`h-4 w-4 shrink-0 ${on ? 'text-white' : 'text-slate-400'}`} aria-hidden="true" />
                <span>{label}</span>
                <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none tabular-nums ${
                        on ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                >
                    {jumlah}
                </span>
            </button>
        );
    };

    return (
        <div className="space-y-4 sm:space-y-5">
            {contoh && (
                <p role="note" className="flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-amber-800 sm:px-4">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                    <span>
                        <strong className="font-semibold text-amber-900">Data contoh.</strong>{' '}
                        Tanggapan, perubahan status, penolakan, dan pengarsipan hanya tersimpan di layar ini dan hilang saat halaman dimuat ulang.
                    </span>
                </p>
            )}

            {terpilih ? (
                <ComplaintDetail
                    pengaduan={terpilih}
                    onKembali={() => setKode(null)}
                    onTanggapi={() => setModal('tanggapan')}
                    onTolak={() => setModal('tolak')}
                    onArsip={() => setModal('arsip')}
                    onPulihkan={() => pulihkan(terpilih.kode, lapor)}
                />
            ) : (
                <>
                    <PengaduanStats semua={daftar} />
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div
                            role="group"
                            aria-label="Pilih daftar pengaduan"
                            className="inline-flex w-full gap-1 rounded-2xl border border-slate-200 bg-white p-1 shadow-xs sm:w-auto"
                        >
                            {tab('aktif', 'Laporan Aktif', Inbox, aktif.length)}
                            {tab('arsip', 'Arsip', Archive, arsip.length)}
                        </div>
                    </div>
                    <ComplaintTable key={mode} daftar={mode === 'aktif' ? aktif : arsip} mode={mode} onBuka={setKode} />
                </>
            )}

            <Dialog open={modal === 'tanggapan' && !!terpilih} onClose={tutupModal} judul="Beri tanggapan" lebar="max-w-xl">
                {terpilih && (
                    <ReplyForm
                        pengaduan={terpilih}
                        memproses={memproses}
                        onBatal={tutupModal}
                        onKirim={(d) => kirimTanggapan(terpilih.kode, d, (r) => { if (lapor(r)) tutupModal(); })}
                    />
                )}
            </Dialog>
            <Dialog open={modal === 'tolak' && !!terpilih} onClose={tutupModal} judul="Tolak laporan" lebar="max-w-xl">
                {terpilih && (
                    <RejectionForm
                        pengaduan={terpilih}
                        namaPegawai={namaPegawai}
                        memproses={memproses}
                        onBatal={tutupModal}
                        onTolak={(d) => tolakLaporan(terpilih.kode, d, (r) => { if (lapor(r)) tutupModal(); })}
                    />
                )}
            </Dialog>
            <ArchiveConfirmation
                pengaduan={modal === 'arsip' ? terpilih : null}
                memproses={memproses}
                onBatal={tutupModal}
                onKonfirmasi={() => arsipkan(terpilih.kode, (r) => { if (lapor(r)) { tutupModal(); setKode(null); } })}
            />

            <ToastStack toasts={toasts} onTutup={tutup} />
        </div>
    );
}
