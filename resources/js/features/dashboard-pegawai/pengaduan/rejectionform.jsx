import { useState } from 'react';
import Select2 from '../../../components/ui/select2';
import { ALASAN_TOLAK } from '../shared/pengaduanstatus';
import { hariIni, tanggalIndo } from '../shared/pengaduanformat';
import FormKolom, { kelasInput, tombolSekunder } from './formkolom';

const MIN = 20;

// Form penolakan laporan. Semua kolom wajib. Modal ini sekaligus menjadi konfirmasi:
// pegawai harus mencentang pernyataan sebelum keputusan dikirim.
export default function RejectionForm({ pengaduan, namaPegawai, onTolak, onBatal, memproses = false }) {
    const [alasan, setAlasan] = useState('');
    const [hasil, setHasil] = useState('');
    const [catatan, setCatatan] = useState('');
    const [paham, setPaham] = useState(false);
    const [galat, setGalat] = useState({});

    const kirim = (e) => {
        e.preventDefault();
        const g = {};
        if (!alasan) g.alasan = 'Pilih alasan penolakan.';
        if (hasil.trim().length < MIN) g.hasil = `Hasil pemeriksaan minimal ${MIN} karakter.`;
        if (catatan.trim().length < MIN) g.catatan = `Catatan untuk warga minimal ${MIN} karakter.`;
        if (!paham) g.paham = 'Centang pernyataan ini untuk melanjutkan.';
        setGalat(g);
        if (Object.keys(g).length === 0) onTolak({ alasan, hasil, catatan });
    };

    return (
        <form onSubmit={kirim} noValidate className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
                <FormKolom id="tolak-kode" label="Kode pengaduan">
                    <input id="tolak-kode" readOnly value={pengaduan.kode} className={`${kelasInput(false)} font-mono`} />
                </FormKolom>
                <FormKolom id="tolak-tanggal" label="Tanggal penolakan">
                    <input id="tolak-tanggal" readOnly value={tanggalIndo(hariIni())} className={kelasInput(false)} />
                </FormKolom>
            </div>
            <FormKolom id="tolak-pegawai" label="Pegawai yang menangani">
                <input id="tolak-pegawai" readOnly value={namaPegawai} className={kelasInput(false)} />
            </FormKolom>

            <FormKolom id="tolak-alasan" label="Alasan penolakan" galat={galat.alasan}>
                <Select2
                    id="tolak-alasan"
                    value={alasan}
                    onChange={setAlasan}
                    options={ALASAN_TOLAK}
                    placeholder="Pilih alasan"
                    error={Boolean(galat.alasan)}
                    size="lg"
                    triggerClassName="bg-white"
                />
            </FormKolom>

            <FormKolom id="tolak-hasil" label="Hasil pemeriksaan atau penyelidikan" galat={galat.hasil} petunjuk="Jelaskan apa yang diperiksa dan temuannya. Tercatat di riwayat dan dapat dilihat pelapor.">
                <textarea id="tolak-hasil" rows={4} value={hasil} onChange={(e) => setHasil(e.target.value)} aria-invalid={galat.hasil ? 'true' : undefined} className={`${kelasInput(galat.hasil)} resize-y`} />
            </FormKolom>

            <FormKolom id="tolak-catatan" label="Catatan penjelasan kepada warga" galat={galat.catatan} petunjuk="Tulis dengan bahasa yang mudah dipahami dan sopan. Sebutkan bila pelapor boleh melapor kembali.">
                <textarea id="tolak-catatan" rows={3} value={catatan} onChange={(e) => setCatatan(e.target.value)} aria-invalid={galat.catatan ? 'true' : undefined} className={`${kelasInput(galat.catatan)} resize-y`} />
            </FormKolom>

            <div>
                <label className="flex items-start gap-2.5 text-sm text-navy">
                    <input type="checkbox" checked={paham} onChange={(e) => setPaham(e.target.checked)} aria-describedby={galat.paham ? 'tolak-paham-galat' : undefined} className="mt-0.5 h-4 w-4 shrink-0 rounded border-edge accent-[#2563EB]" />
                    <span>Saya sudah memeriksa laporan ini dan memahami bahwa keputusan akan terlihat oleh pelapor serta tidak dapat diubah. Laporan tidak dihapus dan tetap tersimpan.</span>
                </label>
                {galat.paham && <p id="tolak-paham-galat" role="alert" className="mt-1.5 text-[13px] font-medium text-alert">{galat.paham}</p>}
            </div>

            <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
                <button type="button" onClick={onBatal} disabled={memproses} className={tombolSekunder}>Batal</button>
                <button type="submit" disabled={memproses} className="inline-flex h-11 items-center justify-center rounded-xl border border-alert bg-alert px-5 text-sm font-semibold text-white transition-colors hover:border-[#9E4450] hover:bg-[#9E4450] focus:outline-none focus-visible:ring-[3px] focus-visible:ring-alert/40 focus-visible:ring-offset-2 disabled:opacity-60">
                    {memproses ? 'Memproses…' : 'Tolak Laporan'}
                </button>
            </div>
        </form>
    );
}
