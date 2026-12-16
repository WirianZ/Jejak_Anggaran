import { useState } from 'react';
import { ChevronLeft, ChevronRight, FileText, ImageOff, ImagePlus, Trash2, X } from 'lucide-react';
import Dialog from '../../../components/ui/dialog';
import EmptyState from '../../../components/ui/emptystate';
import FilePicker from './filepicker';
import { tombolSekunder, tombolUtama, kelasInput } from '../pengaduan/formkolom';
import { hariIni, tanggalIndo, ukuranFile } from './proyekformat';

// Tab Dokumentasi: galeri foto (pratinjau besar), tambah foto, hapus foto, dan daftar dokumen pendukung.
// onTambah(daftar, tanggal) dan onHapus(fotoId) mengembalikan { ok, pesan } (lihat proyekstore.js).
export default function ProyekDocumentation({ proyek: p, onTambah, onHapus }) {
    const [indeks, setIndeks] = useState(null); // foto yang sedang dilihat besar
    const [tambah, setTambah] = useState(false);
    const [baru, setBaru] = useState([]);
    const [tanggal, setTanggal] = useState(hariIni());
    const [hapusId, setHapusId] = useState(null);

    const foto = p.dokumentasi;
    const dilihat = indeks !== null ? foto[indeks] : null;
    const akanDihapus = foto.find((f) => f.id === hapusId);

    const tutupTambah = () => {
        baru.forEach((f) => f.url?.startsWith('blob:') && URL.revokeObjectURL(f.url));
        setBaru([]);
        setTanggal(hariIni());
        setTambah(false);
    };
    const [memproses, setMemproses] = useState(false);

    const simpan = () => {
        setMemproses(true);
        onTambah(baru, tanggal, (r) => {
            setMemproses(false);
            if (r?.ok) {
                baru.forEach((f) => f.url?.startsWith('blob:') && URL.revokeObjectURL(f.url));
                setBaru([]);
                setTanggal(hariIni());
                setTambah(false);
            }
        });
    };
    const geser = (arah) => setIndeks((i) => (i + arah + foto.length) % foto.length);

    return (
        <div className="space-y-5">
            <section className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-base font-bold text-navy">Galeri dokumentasi</h2>
                        <p className="text-[13px] text-muted">{foto.length} foto</p>
                    </div>
                    <button type="button" onClick={() => setTambah(true)} className={tombolUtama}>
                        <ImagePlus className="h-4 w-4" aria-hidden="true" />
                        Tambah Dokumentasi
                    </button>
                </div>

                {foto.length === 0 ? (
                    <EmptyState ikon={ImageOff} judul="Belum ada dokumentasi" deskripsi="Unggah foto kemajuan pekerjaan agar warga dan auditor dapat memantau di lapangan." />
                ) : (
                    <ul className="mt-5 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3">
                        {foto.map((f, i) => (
                            <li key={f.id} className="group overflow-hidden rounded-xl border border-line bg-white">
                                <button type="button" onClick={() => setIndeks(i)} aria-label={`Lihat foto: ${f.keterangan}`} className="block w-full focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary">
                                    <img src={f.url} alt={f.keterangan} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                                </button>
                                <div className="flex items-start justify-between gap-2 p-3">
                                    <div className="min-w-0">
                                        <p className="line-clamp-2 text-sm font-semibold leading-snug text-navy">{f.keterangan}</p>
                                        <p className="mt-0.5 text-xs text-muted">{tanggalIndo(f.tanggal)}</p>
                                    </div>
                                    <button type="button" onClick={() => setHapusId(f.id)} aria-label={`Hapus foto: ${f.keterangan}`} className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-body transition-colors hover:bg-[#FEF2F2] hover:text-alert focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            {p.dokumen.length > 0 && (
                <section className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
                    <h2 className="text-base font-bold text-navy">Dokumen pendukung</h2>
                    <ul className="mt-3 divide-y divide-line">
                        {p.dokumen.map((d) => (
                            <li key={d.id} className="flex items-center gap-3 py-3">
                                <FileText className="h-5 w-5 shrink-0 text-cta" aria-hidden="true" />
                                {d.url ? (
                                    <a href={d.url} target="_blank" rel="noreferrer" className="min-w-0 flex-1 truncate text-sm font-medium text-blue-600 hover:underline">{d.nama}</a>
                                ) : (
                                    <span className="min-w-0 flex-1 truncate text-sm font-medium text-navy">{d.nama}</span>
                                )}
                                <span className="text-xs text-muted">{ukuranFile(d.ukuran)}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {/* Pratinjau besar */}
            <Dialog open={!!dilihat} onClose={() => setIndeks(null)} judul={dilihat?.keterangan ?? 'Foto'} lebar="max-w-3xl">
                {dilihat && (
                    <div className="space-y-4">
                        <div className="relative overflow-hidden rounded-xl bg-surface">
                            <img src={dilihat.url} alt={dilihat.keterangan} className="max-h-[60vh] w-full object-contain" />
                            {foto.length > 1 && (
                                <>
                                    <button type="button" onClick={() => geser(-1)} aria-label="Foto sebelumnya" className="absolute left-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-navy shadow hover:bg-white focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary"><ChevronLeft className="h-5 w-5" aria-hidden="true" /></button>
                                    <button type="button" onClick={() => geser(1)} aria-label="Foto berikutnya" className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-navy shadow hover:bg-white focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary"><ChevronRight className="h-5 w-5" aria-hidden="true" /></button>
                                </>
                            )}
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <p className="text-sm text-muted">Diambil {tanggalIndo(dilihat.tanggal)} · Foto {indeks + 1} dari {foto.length}</p>
                            <button type="button" onClick={() => { setHapusId(dilihat.id); setIndeks(null); }} className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-edge px-3 text-[13px] font-semibold text-alert hover:border-alert hover:bg-[#FEF2F2] focus:outline-none focus-visible:ring-[3px] focus-visible:ring-alert/40">
                                <Trash2 className="h-4 w-4" aria-hidden="true" />
                                Hapus foto
                            </button>
                        </div>
                    </div>
                )}
            </Dialog>

            {/* Tambah foto */}
            <Dialog open={tambah} onClose={tutupTambah} judul="Tambah dokumentasi" lebar="max-w-2xl">
                <div className="space-y-4">
                    <FilePicker id="foto-baru" label="Foto" accept="image/*" jenis="gambar" multiple maksMB={2} petunjuk="JPG atau PNG, maksimal 2 MB per foto" nilai={baru} tampilkanDaftar={false} onTambah={(f) => setBaru((x) => [...x, ...f.map((b) => ({ ...b, keterangan: '' }))])} onHapus={() => {}} />
                    {baru.length > 0 && (
                        <ul className="space-y-3">
                            {baru.map((f) => (
                                <li key={f.id} className="flex items-start gap-3 rounded-xl border border-line p-2.5">
                                    <img src={f.url} alt={`Pratinjau ${f.nama}`} className="h-16 w-20 shrink-0 rounded-lg object-cover" />
                                    <div className="min-w-0 flex-1">
                                        <label htmlFor={`ket-${f.id}`} className="sr-only">Keterangan untuk {f.nama}</label>
                                        <input id={`ket-${f.id}`} type="text" maxLength={100} value={f.keterangan} onChange={(e) => setBaru((x) => x.map((b) => (b.id === f.id ? { ...b, keterangan: e.target.value } : b)))} placeholder="Keterangan foto (mis. Pengecoran segmen 2)" className={`${kelasInput(false)} h-10`} />
                                        <p className="mt-1 truncate text-xs text-muted">{f.nama} · {ukuranFile(f.ukuran)}</p>
                                    </div>
                                    <button type="button" onClick={() => { URL.revokeObjectURL(f.url); setBaru((x) => x.filter((b) => b.id !== f.id)); }} aria-label={`Hapus ${f.nama}`} className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-body hover:bg-surface hover:text-alert focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"><X className="h-4 w-4" aria-hidden="true" /></button>
                                </li>
                            ))}
                        </ul>
                    )}
                    <div>
                        <label htmlFor="tanggal-foto" className="mb-1.5 block text-sm font-semibold text-navy">Tanggal dokumentasi</label>
                        <input id="tanggal-foto" type="date" max={hariIni()} value={tanggal} onChange={(e) => setTanggal(e.target.value)} className={`${kelasInput(false)} h-11 sm:w-56`} />
                    </div>
                </div>
                <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                    <button type="button" onClick={tutupTambah} disabled={memproses} className={tombolSekunder}>Batal</button>
                    <button type="button" onClick={simpan} disabled={memproses || baru.length === 0 || !tanggal} className={tombolUtama}>{memproses ? 'Mengunggah…' : `Simpan ${baru.length > 0 ? `${baru.length} foto` : ''}`}</button>
                </div>
            </Dialog>

            {/* Konfirmasi hapus */}
            <Dialog open={!!akanDihapus} onClose={() => setHapusId(null)} judul="Hapus foto dokumentasi?" lebar="max-w-md">
                {akanDihapus && (
                    <>
                        <div className="flex items-start gap-3">
                            <img src={akanDihapus.url} alt="" className="h-16 w-20 shrink-0 rounded-lg object-cover" />
                            <p className="text-sm leading-relaxed text-body">Foto <strong className="text-navy">{akanDihapus.keterangan}</strong> akan dihapus dari galeri proyek dan tidak dapat dikembalikan.</p>
                        </div>
                        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                            <button type="button" onClick={() => setHapusId(null)} className={tombolSekunder}>Batal</button>
                            <button type="button" onClick={() => { onHapus(akanDihapus.id); setHapusId(null); }} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-alert bg-alert px-5 text-sm font-semibold text-white hover:brightness-95 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-alert/40 focus-visible:ring-offset-2">Hapus foto</button>
                        </div>
                    </>
                )}
            </Dialog>
        </div>
    );
}
