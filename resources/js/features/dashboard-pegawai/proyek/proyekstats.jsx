import { CircleCheck, Hammer, HardHat, Wallet } from 'lucide-react';
import { persen, rupiah, rupiahRingkas } from './proyekformat';

function Kartu({ ikon: Ikon, chip, nilai, label, keterangan, warnaNilai = 'text-slate-900', judul }) {
    return (
        <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:border-blue-300 hover:shadow-md">
            <div className="flex items-center justify-between gap-2">
                <h3 className="truncate text-[11px] font-bold uppercase tracking-wider text-slate-500">{label}</h3>
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl border ${chip}`}>
                    <Ikon className="h-4 w-4" aria-hidden="true" />
                </span>
            </div>
            <div className="mt-2.5">
                <p className={`truncate text-2xl font-extrabold leading-none tracking-tight tabular-nums ${warnaNilai}`} title={judul}>
                    {nilai}
                </p>
                <p className="mt-1.5 text-[11px] font-medium text-slate-400">{keterangan}</p>
            </div>
        </article>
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
        <section aria-label="Ringkasan proyek" className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:gap-3.5 xl:grid-cols-4">
            <Kartu
                ikon={HardHat}
                chip="border-slate-200/80 bg-slate-50 text-slate-600"
                nilai={total}
                label="Total Proyek"
                keterangan={`Tersebar di ${tahun} tahun anggaran`}
            />
            <Kartu
                ikon={Hammer}
                chip="border-blue-200/80 bg-blue-50 text-blue-600"
                warnaNilai="text-blue-600"
                nilai={n('berjalan')}
                label="Proyek Berjalan"
                keterangan={tertunda ? `${tertunda} proyek tertunda` : `${n('persiapan')} dalam persiapan`}
            />
            <Kartu
                ikon={CircleCheck}
                chip="border-emerald-200/80 bg-emerald-50 text-emerald-600"
                warnaNilai="text-emerald-600"
                nilai={n('selesai')}
                label="Proyek Selesai"
                keterangan={`${persen(n('selesai'), total)}% dari seluruh proyek`}
            />
            <Kartu
                ikon={Wallet}
                chip="border-amber-200/80 bg-amber-50 text-amber-600"
                nilai={rupiahRingkas(anggaran)}
                judul={rupiah(anggaran)}
                label="Total Anggaran"
                keterangan={`Terserap ${rupiahRingkas(terpakai)} (${persen(terpakai, anggaran)}%)`}
            />
        </section>
    );
}
