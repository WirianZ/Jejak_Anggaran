import { useState } from 'react';
import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight, Eye, MapPin, Map, Pencil, Plus, SearchX } from 'lucide-react';
import EmptyState from '../../../components/ui/emptystate';
import { kartu, biru, putih } from '../jenis-surat/bagian';
import { URL_DUSUN, ikonKotak, lencanaKuning } from './konstanta';

const th = 'px-4 py-3 text-left text-xs font-semibold text-muted';
const td = 'px-4 py-3 text-sm text-body';
const kecil = 'h-9 !px-3 text-[13px]';

export default function TabelDusun({ dusun, adaData, cari }) {
    const [per, setPer] = useState(5);
    const [hal, setHal] = useState(1);
    const jumlahHal = Math.max(1, Math.ceil(dusun.length / per));
    const halaman = Math.min(hal, jumlahHal);
    const baris = dusun.slice((halaman - 1) * per, halaman * per);
    const mulai = dusun.length ? (halaman - 1) * per + 1 : 0;

    return (
        <div className={`${kartu} !p-0 overflow-hidden`}>
            {baris.length === 0 ? (
                adaData ? <EmptyState ikon={SearchX} judul="Dusun tidak ditemukan" deskripsi={`Tidak ada hasil untuk “${cari}”.`} /> : (
                    <EmptyState ikon={Map} judul="Belum ada data dusun" deskripsi="Tambahkan dusun pertama untuk mulai mendata wilayah dan kepala dusun."
                        aksi={<Link href={`${URL_DUSUN}/tambah`} className={biru}><Plus className="h-4 w-4" />Tambah Dusun</Link>} />
                )
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[720px]">
                        <thead className="border-b border-line">
                            <tr><th className={th}>No.</th><th className={th}>Nama dusun</th><th className={th}>Kepala dusun</th><th className={th}>Jumlah RT</th><th className={th}>Jumlah RW</th><th className={th}>Keterangan</th><th className={th}>Aksi</th></tr>
                        </thead>
                        <tbody className="divide-y divide-line">
                            {baris.map((d, i) => (
                                <tr key={d.id} className="hover:bg-surface/60">
                                    <td className={td}>{mulai + i}</td>
                                    <td className={td}>
                                        <span className="flex items-center gap-2.5 font-semibold text-navy">
                                            <span className={`${ikonKotak} !h-8 !w-8`}><MapPin className="h-4 w-4" aria-hidden="true" /></span>{d.nama}
                                        </span>
                                    </td>
                                    <td className={td}>{d.kepala ? d.kepala.nama : <span className={lencanaKuning}>Belum ditetapkan</span>}</td>
                                    <td className={td}>{d.rt}</td>
                                    <td className={td}>{d.rw}</td>
                                    <td className={td}>{d.keterangan}</td>
                                    <td className={td}>
                                        <div className="flex gap-2">
                                            <Link href={`${URL_DUSUN}/${d.id}`} className={`${putih} ${kecil}`}><Eye className="h-3.5 w-3.5" />Detail</Link>
                                            <Link href={`${URL_DUSUN}/${d.id}/edit`} className={`${putih} ${kecil}`}><Pencil className="h-3.5 w-3.5" />Edit</Link>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 text-xs text-muted">
                <p>Menampilkan {dusun.length ? `${mulai}–${mulai + baris.length - 1} dari ${dusun.length}` : '0'} dusun</p>
                <div className="flex items-center gap-2">
                    <label htmlFor="baris-per-halaman">Baris per halaman</label>
                    <select id="baris-per-halaman" value={per} onChange={(e) => { setPer(Number(e.target.value)); setHal(1); }} className="h-8 rounded-lg border border-edge bg-white px-2 text-navy">
                        <option>5</option><option>10</option>
                    </select>
                    <button type="button" aria-label="Halaman sebelumnya" disabled={halaman <= 1} onClick={() => setHal(halaman - 1)} className={`${putih} !h-8 !px-2`}><ChevronLeft className="h-4 w-4" /></button>
                    <span className="font-semibold text-navy">{halaman} / {jumlahHal}</span>
                    <button type="button" aria-label="Halaman berikutnya" disabled={halaman >= jumlahHal} onClick={() => setHal(halaman + 1)} className={`${putih} !h-8 !px-2`}><ChevronRight className="h-4 w-4" /></button>
                </div>
            </div>
        </div>
    );
}