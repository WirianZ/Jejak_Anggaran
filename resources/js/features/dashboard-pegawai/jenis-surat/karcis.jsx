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

const labelHari = (n) => (n === 0 ? 'Hari ini' : n === 1 ? 'Kemarin' : `${n} hari lalu`);

// Karcis antrean (bentuk tiket tetap dipertahankan, ukuran & padding disesuaikan agar ringkas).
export default function Karcis({ p, posisi, utama = false }) {
    const Ikon = ikonSurat(p.jenis);
    const hari = hariTunggu(p.tanggal);
    const u = URGENSI.find((x) => hari >= x.min);
    const idx = Math.max(0, TAHAP.findIndex(([k]) => k === p.status));

    return (
        <li className={`h-full drop-shadow-[0_4px_10px_rgb(15_23_42/0.07)] ${utama ? 'lg:col-span-2' : ''}`}>
            <article className="karcis flex h-full bg-white">
                <div className={`flex w-(--stub) shrink-0 flex-col items-center justify-center gap-0.5 px-1.5 py-3 text-center ${utama ? 'bg-blue-600 text-white' : u.stub}`}>
                    <span className="text-[10px] font-semibold uppercase tracking-wide opacity-80">Antrean</span>
                    <span className="text-2xl font-extrabold tabular-nums leading-none sm:text-3xl">{posisi}</span>
                    <span className="mt-0.5 text-[10px] font-semibold leading-tight opacity-90">{labelHari(hari)}</span>
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-2 border-l-2 border-dashed border-slate-200 p-3 sm:p-3.5">
                    {utama && (
                        <p className="inline-flex items-center gap-1.5 text-[11px] font-bold text-blue-600">
                            <Hourglass className="h-3 w-3 shrink-0" aria-hidden="true" />
                            Giliran berikutnya, paling lama menunggu
                        </p>
                    )}

                    <div className="flex flex-wrap items-start gap-2.5">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-slate-200/80 bg-slate-50 text-blue-600">
                            <Ikon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1 basis-36">
                            <h3 className={`line-clamp-1 font-bold leading-snug text-slate-900 ${utama ? 'text-sm sm:text-[15px]' : 'text-[13px] sm:text-sm'}`}>
                                {p.jenis}
                            </h3>
                            <p className="truncate text-xs font-medium text-slate-600">{p.pemohon}</p>
                            <p className="truncate font-mono text-[10.5px] text-slate-400">
                                {p.nomor} · {tanggalIndo(p.tanggal)}
                            </p>
                        </div>
                        <SuratStatusBadge status={p.status} />
                    </div>

                    <div role="img" aria-label={`Tahap ${idx + 1} dari ${TAHAP.length}: ${TAHAP[idx][1]}`} className="flex items-center gap-1">
                        {TAHAP.map(([k], i) => (
                            <span key={k} className={`h-1 flex-1 rounded-full ${i <= idx ? 'bg-blue-600' : 'bg-slate-200'}`} />
                        ))}
                    </div>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-0.5">
                        <p className="text-[11px] text-slate-500">
                            <span className="font-semibold text-slate-700">Berikutnya:</span> {LANGKAH[p.status] ?? 'tinjau pesanan'}
                        </p>
                        {(p.status === 'diverifikasi' || p.status === 'ttd') && p.template === false ? (
                            <span
                                role="note"
                                className="inline-flex h-8 items-center rounded-lg border border-slate-200 bg-slate-100 px-3 text-[11px] font-semibold text-slate-500"
                            >
                                Template belum ada
                            </span>
                        ) : (
                            <Link
                                href={
                                    p.status === 'diverifikasi' || p.status === 'ttd'
                                        ? `/dashboard/pegawai/master-jenis-surat/pesanan/${p.id}/buat-surat`
                                        : `/dashboard/pegawai/manajemen-surat/${p.id}`
                                }
                                className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-blue-600 px-3 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/35"
                            >
                                {p.status === 'ttd' ? 'Cetak & terbitkan' : p.status === 'diverifikasi' ? 'Buat surat' : 'Proses pesanan'}
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                        )}
                    </div>
                </div>
            </article>
        </li>
    );
}
