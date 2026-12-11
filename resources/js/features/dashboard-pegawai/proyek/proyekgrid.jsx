import { Link } from '@inertiajs/react';
import { FolderPlus, SearchX } from 'lucide-react';
import EmptyState from '../../../components/ui/emptystate';
import Pagination from '../../../components/ui/pagination';
import ProyekCard from './proyekcard';
import { URL_TAMBAH } from './proyekurl';

function KartuMemuat() {
    return (
        <div className="animate-pulse overflow-hidden rounded-2xl border border-line bg-white shadow-sm" aria-hidden="true">
            <div className="aspect-[16/9] bg-[#E8EEF5]" />
            <div className="space-y-3 p-5">
                <div className="h-3 w-1/3 rounded bg-[#E8EEF5]" />
                <div className="h-5 w-4/5 rounded bg-[#E8EEF5]" />
                <div className="h-3 w-full rounded bg-[#E8EEF5]" />
                <div className="h-14 rounded-xl bg-surface" />
                <div className="h-2 rounded-full bg-[#E8EEF5]" />
            </div>
        </div>
    );
}

// Grid kartu proyek + halaman. `semua` = hasil saringan penuh; grid memotongnya per halaman.
export default function ProyekGrid({ semua, memuat, galat, halaman, ukuran, onHalaman, onHapus, adaFilter, onReset, onCobaLagi }) {
    if (memuat) {
        return (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3" role="status" aria-label="Memuat daftar proyek">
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
        <div className="space-y-5">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3">
                {tampil.map((p) => <ProyekCard key={p.id} proyek={p} onHapus={onHapus} />)}
            </div>
            <div className="rounded-2xl border border-line bg-white shadow-sm">
                <Pagination halaman={aktif} jumlahHalaman={jumlahHalaman} total={semua.length} ukuran={ukuran} onHalaman={onHalaman} />
            </div>
        </div>
    );
}
