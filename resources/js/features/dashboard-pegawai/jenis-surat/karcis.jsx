import { Link } from '@inertiajs/react';
import { ArrowRight, Hourglass } from 'lucide-react';
import SuratStatusBadge from '../shared/suratstatus';
import { tanggalIndo } from '../shared/format';
import { ikonSurat } from './nada';

export const TAHAP = [
    ['diajukan', 'Diajukan'],
    ['diverifikasi', 'Terverifikasi'],
    ['ttd', 'Menunggu tanda tangan'],
];

const LANGKAH = {
    diajukan: 'periksa dan verifikasi dokumen',
    diverifikasi: 'buat surat dan cetak PDF-nya',
    ttd: 'terbitkan setelah ditandatangani',
};

// Makin lama menunggu, makin hangat warna kepala karcisnya.
const URGENSI = [
    { min: 7, stub: 'bg-rose-100 text-rose-800' },
    { min: 3, stub: 'bg-amber-100 text-amber-800' },
    { min: 0, stub: 'bg-sky-100 text-sky-800' },
];

export function hariTunggu(tanggal) {
    const awal = new Date(`${tanggal}T00:00:00`);
    if (Number.isNaN(awal.getTime())) return 0;
    return Math.max(0, Math.floor((Date.now() - awal.getTime()) / 86400000));
}

const labelHari = (n) => (n === 0 ? 'Masuk hari ini' : n === 1 ? 'Masuk kemarin' : `Masuk ${n} hari lalu`);

// Karcis antrean. `posisi` = urutan dalam seluruh antrean (terlama = 1), `utama` = giliran berikutnya.
export default function Karcis({ p, posisi, utama = false }) {
    const Ikon = ikonSurat(p.jenis);
    const hari = hariTunggu(p.tanggal);
    const u = URGENSI.find((x) => hari >= x.min);
    const idx = Math.max(0, TAHAP.findIndex(([k]) => k === p.status));

    return (
        <li className={`h-full drop-shadow-[0_8px_10px_rgb(24_50_75/0.10)] ${utama ? 'lg:col-span-2' : ''}`}>
            <article className="karcis flex h-full bg-white">
                <div className={`flex w-(--stub) shrink-0 flex-col items-center justify-center gap-1 px-2 py-4 text-center ${utama ? 'bg-cta text-white' : u.stub}`}>
                    <span className="text-[11px] font-semibold opacity-80">Antrean</span>
                    <span className="text-4xl font-extrabold tabular-nums leading-none">{posisi}</span>
                    <span className="text-[11px] font-semibold leading-tight opacity-90">{labelHari(hari)}</span>
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-3 border-l-2 border-dashed border-slate-300 p-4 sm:p-5">
                    {utama && (
                        <p className="inline-flex items-center gap-1.5 text-xs font-bold text-cta">
                            <Hourglass className="h-3.5 w-3.5" aria-hidden="true" />
                            Giliran berikutnya, paling lama menunggu
                        </p>
                    )}
                    <div className="flex flex-wrap items-start gap-3">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-navy">
                            <Ikon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1 basis-40">
                            <h3 className={`line-clamp-2 font-bold leading-snug text-navy ${utama ? 'text-lg' : ''}`}>{p.jenis}</h3>
                            <p className="truncate text-sm text-slate-700">{p.pemohon}</p>
                            <p className="text-xs text-slate-500">{p.nomor}, diajukan {tanggalIndo(p.tanggal)}</p>
                        </div>
                        <SuratStatusBadge status={p.status} />
                    </div>

                    <div role="img" aria-label={`Tahap ${idx + 1} dari ${TAHAP.length}: ${TAHAP[idx][1]}`} className="flex items-center gap-1.5">
                        {TAHAP.map(([k], i) => (
                            <span key={k} className={`h-1.5 flex-1 rounded-full ${i <= idx ? 'bg-cta' : 'bg-slate-200'}`} />
                        ))}
                    </div>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                        <p className="text-xs text-slate-600">
                            <span className="font-semibold text-navy">Berikutnya:</span> {LANGKAH[p.status] ?? 'tinjau pesanan'}
                        </p>
                        <Link
                            href={`/dashboard/pegawai/manajemen-surat/${p.id}`}
                            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-cta px-3.5 text-[13px] font-semibold text-white transition-colors hover:bg-cta-hover focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary"
                        >
                            Proses pesanan
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </article>
        </li>
    );
}
