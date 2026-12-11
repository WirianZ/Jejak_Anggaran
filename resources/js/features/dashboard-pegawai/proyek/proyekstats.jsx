import { CircleCheck, HardHat, Hammer, Wallet } from 'lucide-react';
import { persen, rupiah, rupiahRingkas } from './proyekformat';

// Kartu statistik proyek. components/ui/statcard.jsx belum punya baris keterangan, jadi kartu ini
// memakai gaya yang sama dan menambah keterangan di bawah label.
function Kartu({ ikon, warna, nilai, label, keterangan, judul }) {
    return (
        <div className="flex items-start gap-4 rounded-2xl border border-line bg-white p-4 shadow-sm sm:p-5">
            <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${warna}`}>{ikon}</span>
            <div className="min-w-0">
                <p className="truncate text-2xl font-bold leading-none tracking-[-0.02em] text-navy sm:text-3xl" title={judul}>{nilai}</p>
                <p className="mt-1.5 text-sm font-semibold leading-snug text-navy">{label}</p>
                <p className="mt-0.5 text-xs leading-snug text-muted">{keterangan}</p>
            </div>
        </div>
    );
}

export default function ProyekStats({ proyek }) {
    const total = proyek.length;
    const n = (st) => proyek.filter((p) => p.status === st).length;
    const anggaran = proyek.reduce((a, p) => a + p.anggaran, 0);
    const terpakai = proyek.reduce((a, p) => a + p.terpakai, 0);
    const tahun = new Set(proyek.map((p) => p.tahun)).size;
    const tertunda = n('tertunda');

    return (
        <section aria-label="Ringkasan proyek" className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-4">
            <Kartu
                ikon={<HardHat className="h-6 w-6" aria-hidden="true" />} warna="bg-soft text-cta"
                nilai={total} label="Total Proyek" keterangan={`Tersebar di ${tahun} tahun anggaran`}
            />
            <Kartu
                ikon={<Hammer className="h-6 w-6" aria-hidden="true" />} warna="bg-[#DBEAFE] text-[#1D4ED8]"
                nilai={n('berjalan')} label="Proyek Berjalan" keterangan={tertunda ? `${tertunda} proyek tertunda` : `${n('persiapan')} proyek dalam persiapan`}
            />
            <Kartu
                ikon={<CircleCheck className="h-6 w-6" aria-hidden="true" />} warna="bg-[#DCFCE7] text-[#15803D]"
                nilai={n('selesai')} label="Proyek Selesai" keterangan={`${persen(n('selesai'), total)}% dari seluruh proyek`}
            />
            <Kartu
                ikon={<Wallet className="h-6 w-6" aria-hidden="true" />} warna="bg-[#FEF3C7] text-[#92400E]"
                nilai={rupiahRingkas(anggaran)} judul={rupiah(anggaran)} label="Total Anggaran Proyek" keterangan={`Terserap ${rupiahRingkas(terpakai)} (${persen(terpakai, anggaran)}%)`}
            />
        </section>
    );
}
