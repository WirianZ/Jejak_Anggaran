import { useEffect, useMemo, useRef, useState } from 'react';
import { router } from '@inertiajs/react';
import { Save } from 'lucide-react';
import Dialog from '../../../components/ui/dialog';
import FormKolom, { kelasInput, tombolSekunder, tombolUtama } from '../pengaduan/formkolom';
import FilePicker from './filepicker';
import { DUSUN, KATEGORI_PROYEK, SUMBER_DANA, TAHUN_ANGGARAN } from './proyekdata';
import { STATUS_PROYEK, URUTAN_STATUS_PROYEK } from './proyekstatus';
import { angkaDari, ribuan, rupiah } from './proyekformat';

const KOSONG = {
    nama: '', kategori: '', deskripsi: '', lokasi: '', dusun: '',
    anggaran: '', sumberDana: '', tahun: String(new Date().getFullYear()), terpakai: '0',
    mulai: '', target: '', status: 'persiapan', progres: '0',
};

// Nilai awal form. Angka disimpan sebagai teks (uang diberi titik ribuan) supaya mudah diketik.
const dariProyek = (p) => ({
    nama: p.nama, kategori: p.kategori, deskripsi: p.deskripsi, lokasi: p.lokasi, dusun: p.dusun,
    anggaran: ribuan(p.anggaran), sumberDana: p.sumberDana, tahun: String(p.tahun), terpakai: ribuan(p.terpakai),
    mulai: p.mulai, target: p.target, status: p.status, progres: String(p.progres),
});

export function validasiProyek(n) {
    const g = {};
    if (n.nama.trim().length < 5) g.nama = 'Nama proyek minimal 5 karakter.';
    if (!n.kategori) g.kategori = 'Pilih kategori proyek.';
    if (n.deskripsi.trim().length < 20) g.deskripsi = 'Deskripsi minimal 20 karakter agar jelas bagi warga.';
    if (!n.lokasi.trim()) g.lokasi = 'Lokasi proyek wajib diisi.';
    if (!n.dusun) g.dusun = 'Pilih dusun terkait.';

    const anggaran = angkaDari(n.anggaran);
    const terpakai = angkaDari(n.terpakai);
    if (anggaran <= 0) g.anggaran = 'Total anggaran harus lebih dari Rp 0.';
    if (!n.sumberDana) g.sumberDana = 'Pilih sumber dana.';
    if (!n.tahun) g.tahun = 'Pilih tahun anggaran.';
    if (terpakai > anggaran) g.terpakai = `Dana digunakan tidak boleh melebihi total anggaran (${rupiah(anggaran)}).`;

    if (!n.mulai) g.mulai = 'Tanggal mulai wajib diisi.';
    if (!n.target) g.target = 'Target penyelesaian wajib diisi.';
    else if (n.mulai && n.target < n.mulai) g.target = 'Target penyelesaian tidak boleh sebelum tanggal mulai.';

    const progres = Number(n.progres);
    if (n.progres === '' || Number.isNaN(progres) || progres < 0 || progres > 100) g.progres = 'Progres harus berupa angka 0 sampai 100.';
    else if (n.status === 'selesai' && progres !== 100) g.progres = 'Proyek berstatus Selesai harus berprogres 100%.';
    else if (n.status === 'belum_dimulai' && progres !== 0) g.progres = 'Proyek yang belum dimulai harus berprogres 0%.';
    return g;
}

function Seksi({ nomor, judul, deskripsi, children }) {
    return (
        <section aria-labelledby={`seksi-${nomor}`} className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-start gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-soft text-sm font-bold text-cta" aria-hidden="true">{nomor}</span>
                <div>
                    <h2 id={`seksi-${nomor}`} className="text-base font-bold text-navy">{judul}</h2>
                    <p className="text-[13px] text-muted">{deskripsi}</p>
                </div>
            </div>
            <div className="grid gap-5 md:grid-cols-2">{children}</div>
        </section>
    );
}

function Pilih({ id, nilai, onUbah, galat, opsi, placeholder }) {
    return (
        <select id={id} value={nilai} onChange={(e) => onUbah(e.target.value)} aria-invalid={galat ? 'true' : undefined} className={`${kelasInput(galat)} h-11`}>
            <option value="">{placeholder}</option>
            {opsi.map((o) => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}
        </select>
    );
}

// Form tambah dan ubah proyek (komponen yang sama). `awal` kosong = tambah.
// Memberi tahu pegawai bila meninggalkan form dengan perubahan yang belum disimpan.
export default function ProyekForm({ awal, memproses = false, onSimpan, onBatal }) {
    const mode = awal ? 'ubah' : 'tambah';
    const [n, setN] = useState(() => (awal ? dariProyek(awal) : KOSONG));
    const [foto, setFoto] = useState(null);
    const [galeri, setGaleri] = useState([]);
    const [dokumen, setDokumen] = useState(() => (awal ? awal.dokumen.map((d) => ({ ...d })) : []));
    const [dicoba, setDicoba] = useState(false);
    const [konfirmasiBatal, setKonfirmasiBatal] = useState(false);
    const lepasGuard = useRef(false);

    const awalSnapshot = useRef(null);
    const snapshot = useMemo(() => JSON.stringify({ n, f: foto?.id, g: galeri.map((x) => x.id), d: dokumen.map((x) => x.id) }), [n, foto, galeri, dokumen]);
    if (awalSnapshot.current === null) awalSnapshot.current = snapshot;
    const kotor = snapshot !== awalSnapshot.current;

    const galat = useMemo(() => (dicoba ? validasiProyek(n) : {}), [dicoba, n]);
    const ubah = (k) => (v) => setN((x) => ({ ...x, [k]: v }));
    const input = (k) => ({ id: k, value: n[k], onChange: (e) => ubah(k)(e.target.value), 'aria-invalid': galat[k] ? 'true' : undefined });

    // Penjaga: pindah halaman lewat link, tombol kembali, atau menutup tab.
    useEffect(() => {
        if (!kotor) return undefined;
        const lepas = router.on('before', (e) => {
            if (lepasGuard.current) return undefined;
            if (!window.confirm('Perubahan belum disimpan akan hilang. Tinggalkan halaman ini?')) {
                e.preventDefault();
                return false;
            }
            return undefined;
        });
        const sebelumTutup = (e) => {
            if (lepasGuard.current) return;
            e.preventDefault();
            e.returnValue = '';
        };
        window.addEventListener('beforeunload', sebelumTutup);
        return () => {
            lepas();
            window.removeEventListener('beforeunload', sebelumTutup);
        };
    }, [kotor]);

    const kirim = (e) => {
        e.preventDefault();
        setDicoba(true);
        const g = validasiProyek(n);
        if (Object.keys(g).length) {
            document.getElementById(Object.keys(g)[0])?.focus();
            return;
        }
        lepasGuard.current = true;
        const hasil = onSimpan({
            nama: n.nama, kategori: n.kategori, deskripsi: n.deskripsi, lokasi: n.lokasi, dusun: n.dusun,
            anggaran: angkaDari(n.anggaran), sumberDana: n.sumberDana, tahun: Number(n.tahun), terpakai: angkaDari(n.terpakai),
            mulai: n.mulai, target: n.target, status: n.status, progres: Number(n.progres),
            foto: foto?.url ?? null, galeri, dokumen,
        });
        if (!hasil?.ok) lepasGuard.current = false; // simpan ditolak: penjaga aktif lagi
    };

    const batal = () => (kotor ? setKonfirmasiBatal(true) : onBatal());
    const buang = () => {
        lepasGuard.current = true;
        onBatal();
    };

    const uang = (k) => ({
        id: k, inputMode: 'numeric', autoComplete: 'off', value: n[k], 'aria-invalid': galat[k] ? 'true' : undefined,
        onChange: (e) => ubah(k)(ribuan(e.target.value)),
    });
    const Rp = <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted">Rp</span>;
    const anggaran = angkaDari(n.anggaran);
    const terpakai = angkaDari(n.terpakai);

    return (
        <form onSubmit={kirim} noValidate className="space-y-5">
            <Seksi nomor="1" judul="Informasi Dasar" deskripsi="Identitas proyek yang akan dilihat warga.">
                <div className="md:col-span-2">
                    <FormKolom id="nama" label="Nama proyek" galat={galat.nama}>
                        <input type="text" maxLength={120} placeholder="Contoh: Pembangunan Drainase Dusun Krajan" {...input('nama')} className={`${kelasInput(galat.nama)} h-11`} />
                    </FormKolom>
                </div>
                <FormKolom id="kategori" label="Kategori proyek" galat={galat.kategori}>
                    <Pilih id="kategori" nilai={n.kategori} onUbah={ubah('kategori')} galat={galat.kategori} opsi={KATEGORI_PROYEK} placeholder="Pilih kategori" />
                </FormKolom>
                <FormKolom id="dusun" label="Dusun terkait" galat={galat.dusun}>
                    <Pilih id="dusun" nilai={n.dusun} onUbah={ubah('dusun')} galat={galat.dusun} opsi={DUSUN.map((d) => ({ value: d, label: `Dusun ${d}` }))} placeholder="Pilih dusun" />
                </FormKolom>
                <div className="md:col-span-2">
                    <FormKolom id="lokasi" label="Lokasi proyek" galat={galat.lokasi} petunjuk="Alamat atau patokan lokasi pekerjaan, mis. nama jalan dan RT/RW.">
                        <input type="text" maxLength={160} placeholder="Jl. Mawar, RT 03 / RW 01" {...input('lokasi')} className={`${kelasInput(galat.lokasi)} h-11`} />
                    </FormKolom>
                </div>
                <div className="md:col-span-2">
                    <FormKolom id="deskripsi" label="Deskripsi proyek" galat={galat.deskripsi} petunjuk={`${n.deskripsi.length}/500 karakter`}>
                        <textarea rows={4} maxLength={500} placeholder="Jelaskan tujuan, volume, dan manfaat proyek…" {...input('deskripsi')} className={`${kelasInput(galat.deskripsi)} resize-y`} />
                    </FormKolom>
                </div>
            </Seksi>

            <Seksi nomor="2" judul="Informasi Anggaran" deskripsi="Pagu dan realisasi dana proyek dalam Rupiah.">
                <FormKolom id="anggaran" label="Total anggaran" galat={galat.anggaran} petunjuk={anggaran > 0 ? rupiah(anggaran) : undefined}>
                    <div className="relative">{Rp}<input type="text" placeholder="150.000.000" {...uang('anggaran')} className={`${kelasInput(galat.anggaran)} h-11 pl-10`} /></div>
                </FormKolom>
                <FormKolom id="sumberDana" label="Sumber dana" galat={galat.sumberDana}>
                    <Pilih id="sumberDana" nilai={n.sumberDana} onUbah={ubah('sumberDana')} galat={galat.sumberDana} opsi={SUMBER_DANA} placeholder="Pilih sumber dana" />
                </FormKolom>
                <FormKolom id="tahun" label="Tahun anggaran" galat={galat.tahun}>
                    <Pilih id="tahun" nilai={n.tahun} onUbah={ubah('tahun')} galat={galat.tahun} opsi={TAHUN_ANGGARAN.map((t) => ({ value: String(t), label: `TA ${t}` }))} placeholder="Pilih tahun" />
                </FormKolom>
                <FormKolom id="terpakai" label="Dana yang telah digunakan" galat={galat.terpakai} petunjuk={anggaran > 0 && !galat.terpakai ? `Sisa anggaran ${rupiah(Math.max(0, anggaran - terpakai))}` : undefined}>
                    <div className="relative">{Rp}<input type="text" placeholder="0" {...uang('terpakai')} className={`${kelasInput(galat.terpakai)} h-11 pl-10`} /></div>
                </FormKolom>
            </Seksi>

            <Seksi nomor="3" judul="Informasi Pelaksanaan" deskripsi="Jadwal, status, dan kemajuan pekerjaan.">
                <FormKolom id="mulai" label="Tanggal mulai" galat={galat.mulai}>
                    <input type="date" {...input('mulai')} className={`${kelasInput(galat.mulai)} h-11`} />
                </FormKolom>
                <FormKolom id="target" label="Target penyelesaian" galat={galat.target}>
                    <input type="date" min={n.mulai || undefined} {...input('target')} className={`${kelasInput(galat.target)} h-11`} />
                </FormKolom>
                <FormKolom id="status" label="Status proyek">
                    <Pilih id="status" nilai={n.status} onUbah={ubah('status')} opsi={URUTAN_STATUS_PROYEK.map((s) => ({ value: s, label: STATUS_PROYEK[s].label }))} placeholder="Pilih status" />
                </FormKolom>
                <FormKolom id="progres" label="Persentase progres" galat={galat.progres} petunjuk="Selesai = 100%, Belum Dimulai = 0%.">
                    <div className="flex items-center gap-3">
                        <input type="range" min={0} max={100} step={5} value={Number(n.progres) || 0} onChange={(e) => ubah('progres')(e.target.value)} aria-label="Geser persentase progres" className="h-2 flex-1 cursor-pointer accent-[#2563EB]" />
                        <div className="relative w-24 shrink-0">
                            <input type="number" min={0} max={100} {...input('progres')} className={`${kelasInput(galat.progres)} h-11 pr-8`} />
                            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted">%</span>
                        </div>
                    </div>
                </FormKolom>
            </Seksi>

            <section aria-labelledby="seksi-4" className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-5 flex items-start gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-soft text-sm font-bold text-cta" aria-hidden="true">4</span>
                    <div>
                        <h2 id="seksi-4" className="text-base font-bold text-navy">Dokumentasi</h2>
                        <p className="text-[13px] text-muted">Foto dan berkas pendukung. Pratinjau hanya di layar ini sampai backend tersambung.</p>
                    </div>
                </div>
                <div className="grid gap-6 lg:grid-cols-2">
                    <div className="space-y-3">
                        {mode === 'ubah' && !foto && (
                            <div className="flex items-center gap-3 rounded-xl border border-line bg-surface p-2.5">
                                <img src={awal.foto} alt="Foto utama saat ini" className="h-14 w-20 rounded-lg object-cover" />
                                <p className="text-[13px] text-muted">Foto utama saat ini. Pilih foto baru untuk menggantinya.</p>
                            </div>
                        )}
                        <FilePicker id="fotoUtama" label="Foto utama" accept="image/*" jenis="gambar" maksMB={2} petunjuk="JPG atau PNG, maksimal 2 MB" nilai={foto ? [foto] : []} onTambah={(f) => setFoto(f[0])} onHapus={() => setFoto(null)} />
                    </div>
                    <FilePicker id="galeri" label="Foto dokumentasi" accept="image/*" jenis="gambar" multiple maksMB={2} petunjuk="Boleh lebih dari satu foto, maksimal 2 MB per foto" nilai={galeri} onTambah={(f) => setGaleri((x) => [...x, ...f])} onHapus={(id) => setGaleri((x) => x.filter((f) => f.id !== id))} />
                    <div className="lg:col-span-2">
                        <FilePicker id="dokumen" label="Dokumen pendukung" accept=".pdf,.doc,.docx,.xls,.xlsx" jenis="dokumen" multiple maksMB={5} petunjuk="PDF, Word, atau Excel, maksimal 5 MB per file" nilai={dokumen} onTambah={(f) => setDokumen((x) => [...x, ...f])} onHapus={(id) => setDokumen((x) => x.filter((f) => f.id !== id))} />
                    </div>
                </div>
            </section>

            {dicoba && Object.keys(galat).length > 0 && (
                <p role="alert" className="rounded-xl border border-alert/40 bg-[#FEF2F2] px-4 py-3 text-sm font-medium text-alert">
                    Ada {Object.keys(galat).length} isian yang perlu diperbaiki sebelum proyek disimpan.
                </p>
            )}

            <div className="flex flex-col-reverse gap-2 rounded-2xl border border-line bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[13px] text-muted">{kotor ? 'Ada perubahan yang belum disimpan.' : mode === 'ubah' ? 'Belum ada perubahan.' : 'Isian bertanda wajib harus lengkap.'}</p>
                <div className="flex flex-col-reverse gap-2 sm:flex-row">
                    <button type="button" onClick={batal} className={tombolSekunder}>Batal</button>
                    <button type="submit" disabled={memproses || (mode === 'ubah' && !kotor)} className={tombolUtama}>
                        <Save className="h-4 w-4" aria-hidden="true" />
                        {memproses ? 'Menyimpan…' : mode === 'ubah' ? 'Simpan Perubahan' : 'Simpan Proyek'}
                    </button>
                </div>
            </div>

            <Dialog open={konfirmasiBatal} onClose={() => setKonfirmasiBatal(false)} judul="Buang perubahan?" lebar="max-w-md">
                <p className="text-sm leading-relaxed text-body">Isian yang sudah Anda ubah belum disimpan dan akan hilang jika Anda keluar dari halaman ini.</p>
                <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                    <button type="button" onClick={() => setKonfirmasiBatal(false)} className={tombolSekunder}>Lanjut mengisi</button>
                    <button type="button" onClick={buang} className={tombolUtama}>Buang dan keluar</button>
                </div>
            </Dialog>
        </form>
    );
}
