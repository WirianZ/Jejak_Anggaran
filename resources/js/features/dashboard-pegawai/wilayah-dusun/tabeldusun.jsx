import { useState } from 'react';
import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight, Eye, Map, Pencil, Plus, SearchX, UserRound } from 'lucide-react';
import EmptyState from '../../../components/ui/emptystate';
import { biru, putih } from '../jenis-surat/bagian';
import { URL_DUSUN, lencanaKuning, panel } from './konstanta';
import PetaMini from './petamini';

const kecil = 'h-9 !px-3 text-[13px]';
const chip = 'inline-flex items-center gap-1.5 rounded-lg bg-surface px-2.5 py-1 text-xs font-semibold text-navy ring-1 ring-line';

// Satu dusun = satu lembar petak: siluet peta di kiri, nama dan kode patok, kepala dusun, jumlah RT/RW, dan tombol aksi.
function Petak({ d, no, jeda }) {
    return (
        <li className="hero-in group" style={{ '--d': `${jeda}ms` }}>
            <article className="relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-white bg-white/90 p-4 shadow-sm transition-all duration-300 group-hover:shadow-lg motion-safe:group-hover:-translate-y-0.5 sm:flex-row sm:items-center sm:p-5">
                <span className={`absolute inset-y-0 left-0 w-1 ${d.kepala ? 'bg-[#0F766E]' : 'bg-[#F59E0B]'}`} aria-hidden="true" />
                <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-xl bg-[#ECF6F3] ring-1 ring-[#CFE8E1] sm:h-24 sm:w-44">
                    <PetaMini dusun={d} className="absolute inset-0 h-full w-full" />
                    <span className="absolute left-2 top-2 rounded-md bg-white/90 px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#0F766E] ring-1 ring-[#CFE8E1]">{d.kode}</span>
                </div>

                <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2.5">
                        <span className="text-xs font-bold text-[#94A3B8]">{String(no).padStart(2, '0')}</span>
                        <h3 className="truncate text-lg font-bold tracking-[-0.01em] text-navy">Dusun {d.nama}</h3>
                    </div>
                    <p className="mt-0.5 text-[13px] text-body">{d.keterangan}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                        {d.kepala ? (
                            <span className={chip}><UserRound className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />{d.kepala.nama}</span>
                        ) : (
                            <span className={lencanaKuning}>Belum ditetapkan</span>
                        )}
                        <span className={chip}>{d.rt} RT</span>
                        <span className={chip}>{d.rw} RW</span>
                    </div>
                </div>

                <div className="flex shrink-0 gap-2 sm:flex-col">
                    <Link href={`${URL_DUSUN}/${d.id}`} className={`${putih} ${kecil}`}><Eye className="h-3.5 w-3.5" />Detail<span className="sr-only"> dusun {d.nama}</span></Link>
                    <Link href={`${URL_DUSUN}/${d.id}/edit`} className={`${putih} ${kecil}`}><Pencil className="h-3.5 w-3.5" />Edit<span className="sr-only"> dusun {d.nama}</span></Link>
                </div>
            </article>
        </li>
    );
}

export default function TabelDusun({ dusun, adaData, cari }) {
    const [per, setPer] = useState(5);
    const [hal, setHal] = useState(1);
    const jumlahHal = Math.max(1, Math.ceil(dusun.length / per));
    const halaman = Math.min(hal, jumlahHal);
    const baris = dusun.slice((halaman - 1) * per, halaman * per);
    const mulai = dusun.length ? (halaman - 1) * per + 1 : 0;

    return (
        <div className="space-y-4">
            {baris.length === 0 ? (
                <div className={panel}>
                    {adaData ? (
                        <EmptyState ikon={SearchX} judul="Dusun tidak ditemukan" deskripsi={`Tidak ada hasil untuk “${cari}”.`} />
                    ) : (
                        <EmptyState ikon={Map} judul="Belum ada data dusun" deskripsi="Tambahkan dusun pertama untuk mulai mendata wilayah dan kepala dusun."
                            aksi={<Link href={`${URL_DUSUN}/tambah`} className={biru}><Plus className="h-4 w-4" />Tambah Dusun</Link>} />
                    )}
                </div>
            ) : (
                <ul className="space-y-3">
                    {baris.map((d, i) => <Petak key={d.id} d={d} no={mulai + i} jeda={i * 45} />)}
                </ul>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white bg-white/85 px-4 py-3 text-xs text-body shadow-sm backdrop-blur">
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
