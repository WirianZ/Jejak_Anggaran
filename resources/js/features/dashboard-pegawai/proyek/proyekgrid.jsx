import { Link } from '@inertiajs/react';
import { FolderPlus, SearchX } from 'lucide-react';
import EmptyState from '../../../components/ui/emptystate';
import Pagination from '../../../components/ui/pagination';
import ProyekCard from './proyekcard';
import { URL_TAMBAH } from './proyekurl';

function KartuMemuat() {
    return (
        <div className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm" aria-hidden="true">
            <div className="h-36 bg-slate-200/70 sm:h-40" />
            <div className="space-y-2.5 p-3.5">
                <div className="h-3 w-1/3 rounded bg-slate-200/70" />
                <div className="h-4 w-4/5 rounded bg-slate-200/70" />
                <div className="h-3 w-full rounded bg-slate-200/70" />
                <div className="h-11 rounded-xl bg-slate-100" />
                <div className="h-1.5 rounded-full bg-slate-200/70" />
            </div>
        </div>
    );
}

// Grid kartu proyek + halaman. `semua` = hasil saringan penuh; grid memotongnya per halaman.
export default function ProyekGrid({ semua, memuat, galat, halaman, ukuran, onHalaman, onHapus, adaFilter, onReset, onCobaLagi }) {
    if (memuat) {
        return (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3" role="status" aria-label="Memuat daftar proyek">
                {Array.from({ length: 6 }, (_, i) => <KartuMemuat key={i} />)}
            </div>
        );
    }

    if (galat) {
        return (
            <div className="rounded-2xl border border-line bg-white shadow-sm">
                <EmptyState ikon={SearchX} judul="Daftar proyek gagal dimuat" deskripsi={galat} aksi={<button type="button" onClick={onCobaLagi} className="inline-flex h-10 items-center rounded-xl border border-cta bg-cta px-4 text-sm font-semibold text-white hover:bg-cta-hover">Coba lagi</button>} />
            </div>
        );
    }

    if (semua.length === 0) {
        return (
            <div className="rounded-2xl border border-line bg-white shadow-sm">
                {adaFilter ? (
                    <EmptyState ikon={SearchX} judul="Tidak ada proyek yang cocok" deskripsi="Coba ubah kata kunci atau longgarkan filter." aksi={<button type="button" onClick={onReset} className="inline-flex h-10 items-center rounded-xl border border-edge bg-white px-4 text-sm font-semibold text-navy hover:border-primary hover:bg-surface">Reset filter</button>} />
                ) : (
                    <EmptyState ikon={FolderPlus} judul="Belum ada proyek" deskripsi="Tambahkan proyek fisik pertama untuk mulai memantau progres dan anggarannya." aksi={<Link href={URL_TAMBAH} className="inline-flex h-10 items-center rounded-xl border border-cta bg-cta px-4 text-sm font-semibold text-white hover:bg-cta-hover">+ Tambah Proyek</Link>} />
                )}
            </div>
        );
    }

    const jumlahHalaman = Math.max(1, Math.ceil(semua.length / ukuran));
    const aktif = Math.min(halaman, jumlahHalaman);
    const tampil = semua.slice((aktif - 1) * ukuran, aktif * ukuran);

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {tampil.map((p) => <ProyekCard key={p.id} proyek={p} onHapus={onHapus} />)}
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <Pagination halaman={aktif} jumlahHalaman={jumlahHalaman} total={semua.length} ukuran={ukuran} onHalaman={onHalaman} satuan="proyek" standalone />
            </div>
        </div>
    );
}
