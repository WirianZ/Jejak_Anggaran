import { useState } from 'react';
import { router } from '@inertiajs/react';
import { EyeOff, FileImage, Send, ShieldAlert } from 'lucide-react';
import BerkasField from '../shared/berkasfield';
import Berhasil from '../shared/berhasil';
import { tombolUtama, tombolSekunder } from '../shared/tombol';
import FormField, { inputClass } from '../partisipasi/formfield';
import { KATEGORI } from './kategoripengaduan';

const hariIni = () => new Date().toISOString().slice(0, 10);
const kosong = { subjek: '', uraian: '', kronologi: '', lokasi: '', tanggal: '' };

// TODO(backend): ganti simulasi pada `kirim` dengan POST /pengaduan (multipart: kategori, subjek, uraian,
// kronologi, lokasi, tanggal, anonim, bukti[]). Bila anonim, jangan simpan user_id pada pengaduan.
export default function PengaduanForm({ tutup, nomorBerikut = 1 }) {
    const [kategoriId, setKategoriId] = useState('');
    const [isi, setIsi] = useState(kosong);
    const [bukti, setBukti] = useState([]);
    const [anonim, setAnonim] = useState(false);
    const [galat, setGalat] = useState({});
    const [kode, setKode] = useState(null);
    const [kirimProses, setKirimProses] = useState(false);

    const kategori = KATEGORI.find((k) => k.id === kategoriId);
    const pungli = !!kategori?.pungli;
    const set = (k, v) => setIsi((d) => ({ ...d, [k]: v }));

    const kirim = (e) => {
        e.preventDefault();
        const g = {};
        if (!kategori) g.kategori = 'Pilih kategori pengaduan.';
        if (isi.subjek.trim().length < 5) g.subjek = 'Subjek minimal 5 karakter.';
        if (isi.uraian.trim().length < 15) g.uraian = 'Jelaskan pengaduan minimal 15 karakter.';
        if (pungli) {
            if (isi.kronologi.trim().length < 20) g.kronologi = 'Ceritakan kronologi minimal 20 karakter.';
            if (!isi.lokasi.trim()) g.lokasi = 'Lokasi kejadian wajib diisi.';
            if (!isi.tanggal) g.tanggal = 'Tanggal kejadian wajib diisi.';
            else if (isi.tanggal > hariIni()) g.tanggal = 'Tanggal tidak boleh di masa depan.';
        }
        setGalat(g);
        const pertama = Object.keys(g)[0];
        if (pertama) return document.getElementById(pertama === 'kategori' ? 'kategori-pengaduan' : pertama)?.focus();
        
        setKirimProses(true);
        const data = new FormData();
        data.append('kategori', kategoriId);
        data.append('subjek', isi.subjek);
        data.append('uraian', isi.uraian);
        if (isi.kronologi) data.append('kronologi', isi.kronologi);
        if (isi.lokasi) data.append('lokasi', isi.lokasi);
        if (isi.tanggal) data.append('tanggal', isi.tanggal);
        data.append('anonim', anonim ? '1' : '0');
        bukti.forEach((f) => data.append('bukti[]', f));

        router.post('/dashboard/warga/pengaduan', data, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: (page) => setKode(page.props.flash.sukses),
            onError: (e) => {
                const pesanBukti = Object.entries(e).find(([k]) => k === 'bukti' || k.startsWith('bukti.'))?.[1];
                if (pesanBukti) {
                    setGalat({ bukti: pesanBukti });
                } else {
                    const [kunci, pesan] = Object.entries(e)[0] ?? ['subjek', 'Gagal mengirim pengaduan.'];
                    setGalat({ [kunci]: pesan });
                }
            },
            onFinish: () => setKirimProses(false),
        });
    };

    if (kode) {
        return (
            <Berhasil
                judul="Pengaduan terkirim"
                pesan={anonim ? 'Identitas Anda tidak dicantumkan pada laporan ini. Simpan nomor di bawah untuk melacak tindak lanjutnya.' : 'Pengaduan Anda diterima dan akan ditinjau perangkat desa. Simpan nomor di bawah untuk melacak tindak lanjutnya.'}
                labelKode="Nomor pengaduan"
                kode={kode}
                onTutup={tutup}
            />
        );
    }

    return (
        <form onSubmit={kirim} noValidate className="space-y-4">
            <FormField id="kategori-pengaduan" label="Kategori pengaduan" error={galat.kategori}>
                <div role="radiogroup" aria-label="Kategori pengaduan" id="kategori-pengaduan" tabIndex={-1} className="grid grid-cols-1 gap-2 focus:outline-none min-[380px]:grid-cols-2 sm:grid-cols-3">
                    {KATEGORI.map((k) => {
                        const Ikon = k.ikon;
                        const aktif = kategoriId === k.id;
                        return (
                            <label key={k.id} className={`flex cursor-pointer flex-col items-start gap-1.5 rounded-xl border p-2.5 transition-colors has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-primary/40 sm:p-3 ${aktif ? (k.pungli ? 'border-alert bg-[#FDF2F3] ring-1 ring-alert' : 'border-cta bg-[#EAF2FF] ring-1 ring-cta') : 'border-line bg-white hover:border-primary'}`}>
                                <input type="radio" name="kategori" value={k.id} checked={aktif} onChange={() => { setKategoriId(k.id); setGalat((g) => ({ ...g, kategori: undefined })); }} className="sr-only" />
                                <Ikon className={`h-4 w-4 ${aktif ? (k.pungli ? 'text-alert' : 'text-cta') : 'text-primary-dark'}`} aria-hidden="true" />
                                <span className="text-[13px] font-semibold leading-tight text-navy">{k.nama}</span>
                                <span className="text-[11px] leading-tight text-body">{k.contoh}</span>
                            </label>
                        );
                    })}
                </div>
            </FormField>

            <FormField id="subjek" label="Subjek pengaduan" error={galat.subjek}>
                <input id="subjek" value={isi.subjek} onChange={(e) => set('subjek', e.target.value)} placeholder="Ringkasan singkat, contoh: Jalan Dusun Krajan berlubang" className={`${inputClass(galat.subjek)} h-11`} />
            </FormField>

            <FormField id="uraian" label="Uraian pengaduan" error={galat.uraian}>
                <textarea id="uraian" rows={3} value={isi.uraian} onChange={(e) => set('uraian', e.target.value)} placeholder="Jelaskan apa yang terjadi dan dampaknya bagi warga." className={`${inputClass(galat.uraian)} resize-none py-2.5`} />
            </FormField>

            {pungli && (
                <fieldset className="space-y-4 rounded-2xl border border-alert/30 bg-[#FDF2F3] p-4">
                    <legend className="inline-flex items-center gap-1.5 px-1.5 text-xs font-bold uppercase tracking-[0.06em] text-alert">
                        <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />Detail laporan pungli
                    </legend>
                    <FormField id="kronologi" label="Kronologi kejadian" error={galat.kronologi}>
                        <textarea id="kronologi" rows={4} value={isi.kronologi} onChange={(e) => set('kronologi', e.target.value)} placeholder="Siapa, kapan, berapa jumlah yang diminta, dan bagaimana permintaan itu disampaikan." className={`${inputClass(galat.kronologi)} resize-none py-2.5`} />
                    </FormField>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <FormField id="lokasi" label="Lokasi kejadian" error={galat.lokasi}>
                            <input id="lokasi" value={isi.lokasi} onChange={(e) => set('lokasi', e.target.value)} placeholder="Contoh: Kantor Desa Ngoro" className={`${inputClass(galat.lokasi)} h-11`} />
                        </FormField>
                        <FormField id="tanggal" label="Tanggal kejadian" error={galat.tanggal}>
                            <input id="tanggal" type="date" max={hariIni()} value={isi.tanggal} onChange={(e) => set('tanggal', e.target.value)} className={`${inputClass(galat.tanggal)} h-11`} />
                        </FormField>
                    </div>
                    <BerkasField id="bukti" label="Bukti pendukung (opsional)" petunjuk="Foto, tangkapan layar, atau PDF — maks. 3 berkas, 2 MB per berkas" error={galat.bukti} onChange={setBukti} maks={3} ikon={FileImage} />
                    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-white p-3 has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-primary/40">
                        <input type="checkbox" checked={anonim} onChange={(e) => setAnonim(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#1E5BB8]" />
                        <span>
                            <span className="flex items-center gap-1.5 text-[13px] font-semibold text-navy"><EyeOff className="h-3.5 w-3.5" aria-hidden="true" />Laporkan sebagai anonim</span>
                            <span className="mt-0.5 block text-[11.5px] leading-relaxed text-body">Nama dan NIK Anda tidak ditampilkan kepada petugas. Anda tetap dapat melacak laporan dengan nomor pengaduan.</span>
                        </span>
                    </label>
                </fieldset>
            )}

            <div className="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row sm:justify-end">
                <button type="button" onClick={tutup} className={`${tombolSekunder} w-full sm:w-auto`}>Batal</button>
                <button type="submit" disabled={kirimProses} className={`${tombolUtama} w-full sm:w-auto`}><Send className="h-4 w-4" aria-hidden="true" />{kirimProses ? 'Mengirim…' : 'Kirim Pengaduan'}</button>
            </div>
        </form>
    );
}
