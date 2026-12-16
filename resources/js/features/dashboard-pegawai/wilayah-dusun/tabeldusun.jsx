import { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { Eye, Map, Pencil, Plus, SearchX, Trash2, UserRound } from 'lucide-react';
import Dialog from '../../../components/ui/dialog';
import EmptyState from '../../../components/ui/emptystate';
import Pagination from '../../../components/ui/pagination';
import { aksiEdit, aksiHapus, aksiLihat } from '../../../components/ui/aksi';
import { URL_DUSUN } from './konstanta';
import PetaMini from './petamini';

const chip = 'inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-700';

// Satu dusun = satu kartu ringkas: siluet peta di kiri, nama dan kode patok, kepala dusun, jumlah RT/RW, dan aksi ikon.
function Petak({ d, no, jeda, onHapus }) {
    return (
        <li className="hero-in group" style={{ '--d': `${jeda}ms` }}>
            <article className="relative flex flex-col gap-3.5 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition-all duration-200 hover:border-blue-200 hover:shadow-md sm:flex-row sm:items-center sm:p-4">
                <span className={`absolute inset-y-0 left-0 w-1 ${d.kepala ? 'bg-blue-600' : 'bg-amber-400'}`} aria-hidden="true" />
                <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-xl border border-blue-100 bg-blue-50/60 sm:h-20 sm:w-36">
                    <PetaMini dusun={d} className="absolute inset-0 h-full w-full" />
                    <span className="absolute left-2 top-2 rounded-md border border-blue-200/80 bg-white/95 px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-blue-700">
                        {d.kode}
                    </span>
                </div>

                <div className="min-w-0 flex-1 pl-1">
                    <div className="flex items-baseline gap-2">
                        <span className="text-[11px] font-bold text-slate-400 tabular-nums">{String(no).padStart(2, '0')}</span>
                        <h3 className="truncate text-[15px] font-bold tracking-tight text-slate-900">Dusun {d.nama}</h3>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-slate-500">{d.keterangan}</p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                        {d.kepala ? (
                            <span className={chip}>
                                <UserRound className="h-3 w-3 text-blue-600" aria-hidden="true" />
                                {d.kepala.nama}
                            </span>
                        ) : (
                            <span className="inline-flex items-center rounded-lg border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
                                Belum ditetapkan
                            </span>
                        )}
                        <span className={`${chip} tabular-nums`}>{d.rt} RT</span>
                        <span className={`${chip} tabular-nums`}>{d.rw} RW</span>
                    </div>
                </div>

                <div className="flex shrink-0 items-center justify-end gap-1.5">
                    <Link href={`${URL_DUSUN}/${d.id}`} aria-label={`Detail dusun ${d.nama}`} title="Lihat detail" className={aksiLihat}>
                        <Eye className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link href={`${URL_DUSUN}/${d.id}/edit`} aria-label={`Edit dusun ${d.nama}`} title="Edit dusun" className={aksiEdit}>
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <button type="button" onClick={() => onHapus(d)} aria-label={`Hapus dusun ${d.nama}`} title="Hapus dusun" className={aksiHapus}>
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                </div>
            </article>
        </li>
    );
}

export default function TabelDusun({ dusun, adaData, cari }) {
    const [per, setPer] = useState(5);
    const [hal, setHal] = useState(1);
    const [dihapus, setDihapus] = useState(null);
    const jumlahHal = Math.max(1, Math.ceil(dusun.length / per));
    const halaman = Math.min(hal, jumlahHal);
    const baris = dusun.slice((halaman - 1) * per, halaman * per);
    const mulai = dusun.length ? (halaman - 1) * per + 1 : 0;

    const konfirmasiHapus = () => {
        if (!dihapus) return;
        const target = dihapus;
        setDihapus(null);
        router.delete(`${URL_DUSUN}/${target.id}`, { preserveScroll: true });
    };

    return (
        <div className="space-y-4">
            {baris.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                    {adaData ? (
                        <EmptyState ikon={SearchX} judul="Dusun tidak ditemukan" deskripsi={`Tidak ada hasil untuk “${cari}”.`} />
                    ) : (
                        <EmptyState
                            ikon={Map}
                            judul="Belum ada data dusun"
                            deskripsi="Tambahkan dusun pertama untuk mulai mendata wilayah dan kepala dusun."
                            aksi={
                                <Link
                                    href={`${URL_DUSUN}/tambah`}
                                    className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700"
                                >
                                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />Tambah Dusun
                                </Link>
                            }
                        />
                    )}
                </div>
            ) : (
                <ul className="space-y-3">
                    {baris.map((d, i) => <Petak key={d.id} d={d} no={mulai + i} jeda={i * 45} onHapus={setDihapus} />)}
                </ul>
            )}

            <Dialog open={!!dihapus} onClose={() => setDihapus(null)} judul="Hapus dusun?" lebar="max-w-md">
                {dihapus && (
                    <>
                        <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                            Semua data RT/RW di <strong className="text-slate-900">Dusun {dihapus.nama}</strong> akan dihapus permanen.
                        </p>
                        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                            <button type="button" onClick={() => setDihapus(null)} className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50">Batal</button>
                            <button type="button" onClick={konfirmasiHapus} className="inline-flex h-9 items-center justify-center rounded-xl bg-rose-600 px-4 text-xs font-semibold text-white hover:bg-rose-700">Hapus Dusun</button>
                        </div>
                    </>
                )}
            </Dialog>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <Pagination
                    halaman={halaman}
                    jumlahHalaman={jumlahHal}
                    total={dusun.length}
                    ukuran={per}
                    onHalaman={setHal}
                    satuan="dusun"
                    standalone
                    opsiUkuran={[5, 10]}
                    onUkuran={(n) => {
                        setPer(n);
                        setHal(1);
                    }}
                />
            </div>
        </div>
    );
}
