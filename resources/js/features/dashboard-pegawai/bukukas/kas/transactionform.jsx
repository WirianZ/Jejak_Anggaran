import { useEffect, useState } from 'react';
import { FileText, Image as ImageIcon, TriangleAlert, Upload, X } from 'lucide-react';
import DatePicker from '../../../../components/ui/datepicker';
import Select2 from '../../../../components/ui/select2';
import FormKolom, { kelasInput, tombolSekunder, tombolUtama } from '../../pengaduan/formkolom';
import { KATEGORI_KELUAR, KATEGORI_MASUK, SEKTOR, SUMBER } from '../../data/mockbukukas';
import { hariIni, rupiah } from '../../shared/bukukasformat';

const MAKS_BYTE = 2 * 1024 * 1024;
const TIPE_BOLEH = ['image/jpeg', 'image/png', 'application/pdf'];
const ukuranTeks = (b) => (b >= 1048576 ? `${(b / 1048576).toLocaleString('id-ID', { maximumFractionDigits: 1 })} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);
const angka = (s) => s.replace(/\D/g, '').slice(0, 13);

function bentukAwal(awal, tahun) {
    if (awal) return { jenis: awal.jenis, tanggal: awal.tanggal, nama: awal.nama, keterangan: awal.keterangan, kategori: awal.kategori, sektor: awal.sektor ?? '', sumber: awal.sumber, jumlah: String(awal.jumlah), ketLampiran: awal.ket_lampiran ?? '', lampiranLama: awal.lampiran ?? [] };
    const hari = hariIni();
    return { jenis: 'pengeluaran', tanggal: hari.startsWith(String(tahun)) ? hari : `${tahun}-12-31`, nama: '', keterangan: '', kategori: '', sektor: '', sumber: '', jumlah: '', ketLampiran: '', lampiranLama: [] };
}

function Bagian({ judul, children }) {
    return (
        <fieldset className="space-y-4 rounded-xl border border-line p-4">
            <legend className="px-1.5 text-xs font-bold uppercase tracking-[0.06em] text-muted">{judul}</legend>
            {children}
        </fieldset>
    );
}

// Form tambah/ubah transaksi. `awal` = transaksi yang diedit (null = baru).
// sisaSektor: { idSektor: sisa anggaran } untuk peringatan (tidak memblokir).
export default function TransactionForm({ awal, tahun, sisaSektor = {}, onSimpan, onBatal }) {
    const [f, setF] = useState(() => bentukAwal(awal, tahun));
    const [berkas, setBerkas] = useState(null);
    const [pratinjau, setPratinjau] = useState(null);
    const [galat, setGalat] = useState({});

    const set = (k) => (v) => setF((s) => ({ ...s, [k]: v }));
    const isi = (k) => (e) => set(k)(e.target.value);
    const kategoriOpsi = f.jenis === 'pemasukan' ? KATEGORI_MASUK : KATEGORI_KELUAR;

    useEffect(() => {
        if (!kategoriOpsi.includes(f.kategori)) setF((s) => ({ ...s, kategori: '' }));
    }, [f.jenis]); // eslint-disable-line react-hooks/exhaustive-deps

    useEffect(() => () => pratinjau && URL.revokeObjectURL(pratinjau), [pratinjau]);

    const pilihBerkas = (e) => {
        const b = e.target.files?.[0];
        e.target.value = '';
        if (!b) return;
        if (!TIPE_BOLEH.includes(b.type)) return setGalat((g) => ({ ...g, berkas: 'Format harus JPG, PNG, atau PDF.' }));
        if (b.size > MAKS_BYTE) return setGalat((g) => ({ ...g, berkas: 'Ukuran berkas maksimal 2 MB.' }));
        setGalat((g) => ({ ...g, berkas: undefined }));
        setBerkas(b);
        setPratinjau(b.type.startsWith('image/') ? URL.createObjectURL(b) : null);
    };
    const lepasBerkas = () => { setBerkas(null); setPratinjau(null); };

    const jumlah = Number(f.jumlah || 0);
    const sisa = f.jenis === 'pengeluaran' && f.sektor ? (sisaSektor[f.sektor] ?? 0) + (awal && awal.jenis === 'pengeluaran' && awal.sektor === f.sektor ? awal.jumlah : 0) : null;
    const melebihi = sisa != null && jumlah > sisa;

    const kirim = (e) => {
        e.preventDefault();
        const g = {};
        if (!f.tanggal) g.tanggal = 'Tanggal transaksi wajib diisi.';
        else if (!f.tanggal.startsWith(String(tahun))) g.tanggal = `Tanggal harus berada pada tahun anggaran ${tahun}.`;
        else if (f.tanggal > hariIni()) g.tanggal = 'Tanggal tidak boleh melebihi hari ini.';
        if (f.nama.trim().length < 5) g.nama = 'Nama transaksi minimal 5 karakter.';
        if (!f.kategori) g.kategori = 'Pilih kategori.';
        if (f.jenis === 'pengeluaran' && !f.sektor) g.sektor = 'Pilih sektor anggaran untuk pengeluaran.';
        if (!f.sumber) g.sumber = 'Pilih sumber dana.';
        if (!jumlah) g.jumlah = 'Nominal wajib diisi dan harus lebih dari Rp0.';
        if (galat.berkas) g.berkas = galat.berkas;
        setGalat(g);
        if (Object.keys(g).length) {
            document.getElementById(`trx-${Object.keys(g)[0]}`)?.focus();
            return;
        }
        const lampiran = berkas
            ? [{ id: `baru-${Date.now()}`, nama: berkas.name, tipe: berkas.type.startsWith('image/') ? 'foto' : 'dokumen', ukuran: ukuranTeks(berkas.size), url: pratinjau }]
            : f.lampiranLama;
        onSimpan({ jenis: f.jenis, tanggal: f.tanggal, nama: f.nama.trim(), keterangan: f.keterangan.trim(), kategori: f.kategori, sektor: f.jenis === 'pengeluaran' ? f.sektor : null, sumber: f.sumber, jumlah, lampiran, lampiranFile: berkas, hapusLampiran: !berkas && lampiran.length === 0 && (awal?.lampiran?.length ?? 0) > 0, ket_lampiran: lampiran.length ? f.ketLampiran.trim() : '' });
    };

    const ada = (id) => (galat[id] ? { 'aria-invalid': 'true', 'aria-describedby': `${`trx-${id}`}-galat` } : {});
    const lampiranTampil = berkas ? { nama: berkas.name, ukuran: ukuranTeks(berkas.size), foto: berkas.type.startsWith('image/') } : f.lampiranLama[0] ? { nama: f.lampiranLama[0].nama, ukuran: f.lampiranLama[0].ukuran, foto: f.lampiranLama[0].tipe === 'foto' } : null;

    return (
        <form onSubmit={kirim} noValidate className="max-h-[72vh] space-y-4 overflow-y-auto pr-1">
            <Bagian judul="Informasi transaksi">
                <div role="radiogroup" aria-label="Jenis transaksi" className="grid grid-cols-2 gap-2">
                    {[['pemasukan', 'Pemasukan'], ['pengeluaran', 'Pengeluaran']].map(([v, l]) => (
                        <label key={v} className={`flex cursor-pointer items-center justify-center rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors focus-within:ring-[3px] focus-within:ring-primary ${f.jenis === v ? (v === 'pemasukan' ? 'border-[#2563EB] bg-[#DBEAFE] text-[#1D4ED8]' : 'border-[#EA580C] bg-[#FFEDD5] text-[#9A3412]') : 'border-edge bg-white text-body hover:border-primary'}`}>
                            <input type="radio" name="jenis" value={v} checked={f.jenis === v} onChange={() => set('jenis')(v)} className="sr-only" />{l}
                        </label>
                    ))}
                </div>
                <FormKolom id="trx-tanggal" label="Tanggal transaksi" galat={galat.tanggal}>
                    <DatePicker
                        id="trx-tanggal"
                        value={f.tanggal}
                        min={`${tahun}-01-01`}
                        max={hariIni().startsWith(String(tahun)) ? hariIni() : `${tahun}-12-31`}
                        onChange={set('tanggal')}
                        label="Tanggal transaksi"
                        placeholder="Pilih tanggal transaksi"
                        className="[&>button]:bg-white"
                    />
                </FormKolom>
                <FormKolom id="trx-nama" label="Nama transaksi" galat={galat.nama}>
                    <input id="trx-nama" value={f.nama} maxLength={120} onChange={isi('nama')} placeholder="Contoh: Pembangunan Talud Sungai RT 04" className={kelasInput(galat.nama)} {...ada('nama')} />
                </FormKolom>
                <FormKolom id="trx-keterangan" label="Keterangan" petunjuk="Opsional. Jelaskan rincian atau tujuan transaksi.">
                    <textarea id="trx-keterangan" rows={3} maxLength={500} value={f.keterangan} onChange={isi('keterangan')} className={`${kelasInput(false)} resize-y`} />
                </FormKolom>
            </Bagian>

            <Bagian judul="Klasifikasi">
                <div className="grid gap-4 sm:grid-cols-2">
                    <FormKolom id="trx-kategori" label="Kategori" galat={galat.kategori}>
                        <Select2
                            id="trx-kategori"
                            value={f.kategori}
                            onChange={set('kategori')}
                            options={kategoriOpsi}
                            placeholder="Pilih kategori"
                            error={Boolean(galat.kategori)}
                            ariaDescribedBy={galat.kategori ? 'trx-kategori-galat' : undefined}
                            size="lg"
                            triggerClassName="bg-white"
                        />
                    </FormKolom>
                    <FormKolom id="trx-sumber" label="Sumber dana" galat={galat.sumber}>
                        <Select2
                            id="trx-sumber"
                            value={f.sumber}
                            onChange={set('sumber')}
                            options={SUMBER.map((s) => ({ value: s.id, label: s.nama }))}
                            placeholder="Pilih sumber dana"
                            error={Boolean(galat.sumber)}
                            ariaDescribedBy={galat.sumber ? 'trx-sumber-galat' : undefined}
                            size="lg"
                            triggerClassName="bg-white"
                        />
                    </FormKolom>
                </div>
                {f.jenis === 'pengeluaran' ? (
                    <FormKolom id="trx-sektor" label="Sektor anggaran" galat={galat.sektor} petunjuk="Pengeluaran ini mengurangi sisa anggaran sektor yang dipilih.">
                        <Select2
                            id="trx-sektor"
                            value={f.sektor}
                            onChange={set('sektor')}
                            options={SEKTOR.map((s) => ({ value: s.id, label: s.nama }))}
                            placeholder="Pilih sektor"
                            error={Boolean(galat.sektor)}
                            ariaDescribedBy={galat.sektor ? 'trx-sektor-galat' : undefined}
                            size="lg"
                            triggerClassName="bg-white"
                        />
                    </FormKolom>
                ) : (
                    <p className="rounded-lg bg-surface px-3 py-2 text-[13px] text-body">Pemasukan tidak memakai sektor anggaran. Dana diterima dihitung per sumber dana.</p>
                )}
            </Bagian>

            <Bagian judul="Nominal">
                <FormKolom id="trx-jumlah" label={f.jenis === 'pemasukan' ? 'Jumlah pemasukan' : 'Jumlah pengeluaran'} galat={galat.jumlah}>
                    <div className="relative">
                        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted">Rp</span>
                        <input id="trx-jumlah" inputMode="numeric" autoComplete="off" value={f.jumlah ? Number(f.jumlah).toLocaleString('id-ID') : ''} onChange={(e) => set('jumlah')(angka(e.target.value))} placeholder="0" className={`${kelasInput(galat.jumlah)} pl-10`} {...ada('jumlah')} />
                    </div>
                </FormKolom>
                <p className="rounded-lg bg-soft px-3 py-2 text-sm text-navy">Pratinjau: <strong>{rupiah(jumlah)}</strong></p>
                {melebihi && (
                    <p role="alert" className="flex items-start gap-2 rounded-lg border border-[#FED7AA] bg-[#FFF7ED] px-3 py-2 text-[13px] text-[#9A3412]">
                        <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        Nominal melebihi sisa anggaran sektor ({rupiah(sisa)}). Transaksi tetap bisa disimpan, tetapi sektor ini akan melampaui alokasinya.
                    </p>
                )}
            </Bagian>

            <Bagian judul="Lampiran">
                {lampiranTampil ? (
                    <div className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3">
                        {pratinjau ? <img src={pratinjau} alt="Pratinjau bukti transaksi" className="h-14 w-14 rounded-lg object-cover" /> : (
                            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-white text-body ring-1 ring-line">{lampiranTampil.foto ? <ImageIcon className="h-6 w-6" aria-hidden="true" /> : <FileText className="h-6 w-6" aria-hidden="true" />}</span>
                        )}
                        <span className="min-w-0 flex-1"><span className="block truncate text-[13px] font-semibold text-navy">{lampiranTampil.nama}</span><span className="block text-xs text-muted">{lampiranTampil.ukuran}</span></span>
                        <button type="button" onClick={() => { lepasBerkas(); setF((s) => ({ ...s, lampiranLama: [] })); }} aria-label="Hapus lampiran" className="grid h-8 w-8 place-items-center rounded-lg text-body hover:bg-white hover:text-alert focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"><X className="h-4 w-4" aria-hidden="true" /></button>
                    </div>
                ) : (
                    <FormKolom id="trx-berkas" label="Upload bukti transaksi" galat={galat.berkas} petunjuk="JPG, PNG, atau PDF. Maksimal 2 MB. Opsional.">
                        <label htmlFor="trx-berkas" className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-primary bg-soft/50 px-4 py-5 text-sm font-semibold text-cta hover:bg-soft focus-within:ring-[3px] focus-within:ring-primary">
                            <Upload className="h-4 w-4" aria-hidden="true" />Pilih berkas
                            <input id="trx-berkas" type="file" accept=".jpg,.jpeg,.png,.pdf" onChange={pilihBerkas} className="sr-only" />
                        </label>
                    </FormKolom>
                )}
                {lampiranTampil && galat.berkas && <p role="alert" className="text-[13px] font-medium text-alert">{galat.berkas}</p>}
                {lampiranTampil && (
                    <FormKolom id="trx-ketlampiran" label="Keterangan dokumen" petunjuk="Opsional. Mis. kuitansi pembelian material.">
                        <input id="trx-ketlampiran" value={f.ketLampiran} maxLength={150} onChange={isi('ketLampiran')} className={kelasInput(false)} />
                    </FormKolom>
                )}
            </Bagian>

            <div className="sticky bottom-0 flex flex-wrap justify-end gap-2 border-t border-line bg-white pt-3">
                <button type="button" onClick={onBatal} className={tombolSekunder}>Batal</button>
                <button type="submit" className={tombolUtama}>Simpan transaksi</button>
            </div>
        </form>
    );
}
