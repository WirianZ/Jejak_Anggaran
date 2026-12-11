import { useState } from 'react';
import { Paperclip, Send } from 'lucide-react';
import ModalShell from '../shared/modalshell';
import BerkasField from '../shared/berkasfield';
import Berhasil from '../shared/berhasil';
import { tombolUtama, tombolSekunder } from '../shared/tombol';
import FormField, { inputClass } from '../partisipasi/formfield';
import { JENIS_SURAT, cariJenis } from './jenissurat';

const hariIni = () => new Date().toISOString().slice(0, 10);

// Pop-up "Ajukan Surat Mandiri". onSubmitted(suratBaru) dipanggil setelah berhasil, supaya daftar bertambah.
// TODO(backend): ganti simulasi di `kirim` dengan POST /surat (multipart: jenis, keperluan, data tambahan, berkas[]).
export default function AjukanSuratModal({ open, onClose, onSubmitted, nomorBerikut = 1 }) {
    return (
        <ModalShell open={open} onClose={onClose} judul="Ajukan Surat Mandiri" deskripsi="Pilih jenis surat, isi data yang diminta, lalu lampirkan dokumen pendukung. Perangkat desa akan memverifikasi permohonan Anda.">
            {(tutup) => <FormSurat tutup={tutup} onSubmitted={onSubmitted} nomorBerikut={nomorBerikut} />}
        </ModalShell>
    );
}

function FormSurat({ tutup, onSubmitted, nomorBerikut }) {
    const [jenisId, setJenisId] = useState('');
    const [keperluan, setKeperluan] = useState('');
    const [data, setData] = useState({});
    const [berkas, setBerkas] = useState([]);
    const [galat, setGalat] = useState({});
    const [kode, setKode] = useState(null);

    const jenis = cariJenis(jenisId);
    const set = (k, v) => setData((d) => ({ ...d, [k]: v }));

    const pilihJenis = (id) => {
        setJenisId(id);
        setData({}); // kolom tambahan berbeda tiap jenis, jadi isian lama dibuang
        setGalat({});
    };

    const kirim = (e) => {
        e.preventDefault();
        const g = {};
        if (!jenis) g.jenis = 'Pilih jenis surat terlebih dahulu.';
        if (keperluan.trim().length < 5) g.keperluan = 'Tuliskan keperluan minimal 5 karakter.';
        jenis?.fields.forEach((f) => {
            if (!f.opsional && !String(data[f.id] ?? '').trim()) g[f.id] = 'Kolom ini wajib diisi.';
        });
        if (!berkas.length) g.berkas = 'Lampirkan minimal satu dokumen pendukung.';
        setGalat(g);
        if (Object.keys(g).length) {
            document.getElementById(Object.keys(g)[0])?.focus();
            return;
        }
        const baru = `${jenis.kode}-${new Date().getFullYear()}-${String(nomorBerikut).padStart(4, '0')}`;
        setKode(baru);
        onSubmitted?.({ kode: baru, nama: jenis.nama.replace(/\s*\(.*\)$/, ''), keperluan: keperluan.trim(), tanggal: hariIni(), status: 'diajukan' });
    };

    if (kode) {
        return <Berhasil judul="Permohonan terkirim" pesan="Permohonan Anda masuk antrean verifikasi perangkat desa. Pantau tahapannya pada daftar Dokumen Surat Anda." labelKode="Nomor permohonan" kode={kode} onTutup={tutup} />;
    }

    return (
        <form onSubmit={kirim} noValidate className="space-y-4">
            <FormField id="jenis-surat" label="Jenis surat" error={galat.jenis}>
                <select id="jenis-surat" value={jenisId} onChange={(e) => pilihJenis(e.target.value)} className={`${inputClass(galat.jenis)} h-11`}>
                    <option value="">Pilih jenis surat…</option>
                    {JENIS_SURAT.map((j) => (
                        <option key={j.id} value={j.id}>{j.nama}</option>
                    ))}
                </select>
            </FormField>

            <FormField id="keperluan" label="Keperluan pengajuan" error={galat.keperluan}>
                <input id="keperluan" value={keperluan} onChange={(e) => setKeperluan(e.target.value)} placeholder="Contoh: Pendaftaran beasiswa" className={`${inputClass(galat.keperluan)} h-11`} />
            </FormField>

            {jenis && (
                <fieldset className="space-y-4 rounded-2xl border border-line bg-surface/60 p-4">
                    <legend className="px-1.5 text-xs font-bold uppercase tracking-[0.06em] text-primary-dark">Data {jenis.kode}</legend>
                    {jenis.fields.map((f) => (
                        <FormField key={f.id} id={f.id} label={f.opsional ? `${f.label} (opsional)` : f.label} error={galat[f.id]}>
                            {f.tipe === 'pilih' ? (
                                <select id={f.id} value={data[f.id] ?? ''} onChange={(e) => set(f.id, e.target.value)} className={`${inputClass(galat[f.id])} h-11`}>
                                    <option value="">Pilih…</option>
                                    {f.opsi.map((o) => <option key={o}>{o}</option>)}
                                </select>
                            ) : f.tipe === 'area' ? (
                                <textarea id={f.id} rows={2} value={data[f.id] ?? ''} onChange={(e) => set(f.id, e.target.value)} placeholder={f.placeholder} className={`${inputClass(galat[f.id])} resize-none py-2.5`} />
                            ) : (
                                <input
                                    id={f.id}
                                    type={f.tipe === 'angka' ? 'number' : f.tipe === 'tanggal' ? 'date' : 'text'}
                                    min={f.tipe === 'angka' ? 0 : undefined}
                                    max={f.tipe === 'angka' ? f.maks : f.tipe === 'tanggal' ? hariIni() : undefined}
                                    inputMode={f.tipe === 'angka' ? 'numeric' : undefined}
                                    value={data[f.id] ?? ''}
                                    onChange={(e) => set(f.id, e.target.value)}
                                    placeholder={f.placeholder}
                                    className={`${inputClass(galat[f.id])} h-11`}
                                />
                            )}
                        </FormField>
                    ))}
                </fieldset>
            )}

            <BerkasField
                id="berkas-surat"
                label="Dokumen pendukung"
                petunjuk={jenis ? `Disarankan: ${jenis.dokumen}` : 'Pilih jenis surat untuk melihat dokumen yang disarankan'}
                error={galat.berkas}
                onChange={setBerkas}
                maks={4}
                ikon={Paperclip}
            />

            <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:justify-end">
                <button type="button" onClick={tutup} className={tombolSekunder}>Batal</button>
                <button type="submit" className={tombolUtama}>
                    <Send className="h-4 w-4" aria-hidden="true" />Ajukan Surat
                </button>
            </div>
        </form>
    );
}
