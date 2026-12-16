import { Link } from '@inertiajs/react';
import { ArrowRight, CalendarCheck, CheckCircle2, Clock, TrendingDown, TrendingUp } from 'lucide-react';
import SuratStatusBadge from '../shared/suratstatus';
import { angka, panel } from './gaya';

const URL_MENUNGGU = '/dashboard/pegawai/manajemen-surat?status=diajukan';

// Sorotan kerja: pengajuan yang paling lama menunggu (bila ada), dan perbandingan bulan ini dengan bulan lalu.
export default function Perhatian({ analitik: a, menunggu }) {
    const terlama = a.terlama;
    const maks = Math.max(1, a.bulanIni, a.bulanLalu);
    const delta = a.bulanLalu > 0 ? Math.round(((a.bulanIni - a.bulanLalu) / a.bulanLalu) * 100) : null;
    const naik = delta !== null && delta >= 0;

    return (
        <section aria-label="Sorotan" className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2 xl:grid-cols-[1.65fr_1fr]">
            {terlama ? (
                <article className={`${panel} flex flex-col justify-between border-l-[3px] border-l-amber-400 p-4 sm:p-5`}>
                    <div className="flex flex-wrap items-start justify-between gap-2.5 sm:gap-3">
                        <div className="flex min-w-0 items-start gap-3">
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-amber-200/80 bg-amber-50 text-amber-600">
                                <Clock className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                                <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700">Perlu perhatian</p>
                                <h2 className="mt-0.5 text-[15px] font-bold tracking-tight text-slate-900 sm:text-base">
                                    {a.terlambat > 0 ? `${a.terlambat} pengajuan menunggu lebih dari 3 hari` : `${menunggu} pengajuan menunggu verifikasi`}
                                </h2>
                                <p className="mt-0.5 text-xs text-slate-500">
                                    Yang paling lama menunggu sudah <b className="font-semibold text-slate-800">{terlama.hari} hari</b>.
                                </p>
                            </div>
                        </div>
                        <Link href={URL_MENUNGGU} className="shrink-0 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40">
                            Lihat semua
                        </Link>
                    </div>

                    <div className="mt-4 flex flex-col gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 sm:mt-5 sm:flex-row sm:items-center sm:justify-between sm:p-4">
                        <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                                <p className="truncate text-sm font-bold text-slate-900">{terlama.pemohon}</p>
                                <SuratStatusBadge status={terlama.status} />
                            </div>
                            <p className="mt-1 truncate text-xs text-slate-500">
                                {terlama.jenis} · <span className="font-mono text-slate-600">{terlama.nomor}</span>
                            </p>
                        </div>
                        <Link
                            href={`/dashboard/pegawai/manajemen-surat/${terlama.id}`}
                            className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/40 focus-visible:ring-offset-2 sm:h-9 sm:w-auto"
                        >
                            Proses sekarang
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                    </div>
                </article>
            ) : (
                <article className={`${panel} flex flex-col items-start gap-3 border-l-[3px] border-l-emerald-500 p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-5`}>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-emerald-200/80 bg-emerald-50 text-emerald-600 sm:h-12 sm:w-12">
                        <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">Semua beres</p>
                        <h2 className="mt-0.5 text-[15px] font-bold tracking-tight text-slate-900 sm:text-base">
                            Tidak ada pengajuan yang menunggu verifikasi
                        </h2>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                            Pengajuan baru dari warga akan langsung muncul di sini dan di ikon notifikasi.
                        </p>
                    </div>
                </article>
            )}

            <article className={`${panel} flex flex-col justify-between p-4 sm:p-5`}>
                <div className="flex items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        <CalendarCheck className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                        Pengajuan Bulan Ini
                    </p>
                    {delta !== null && (
                        <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${naik ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-rose-200 bg-rose-50 text-rose-700'}`}>
                            {naik ? <TrendingUp className="h-3 w-3" aria-hidden="true" /> : <TrendingDown className="h-3 w-3" aria-hidden="true" />}
                            {naik ? '+' : ''}{delta}%
                        </span>
                    )}
                </div>

                <div className="mt-2.5 flex items-baseline gap-2">
                    <span className="text-2xl font-extrabold leading-none tracking-tight text-slate-900 tabular-nums sm:text-3xl">{angka(a.bulanIni)}</span>
                    <span className="text-xs font-medium text-slate-400">berkas masuk</span>
                </div>

                <div className="mt-4 space-y-2.5 border-t border-slate-100 pt-3.5 text-xs">
                    {[['Bulan ini', a.bulanIni, 'bg-blue-600'], ['Bulan lalu', a.bulanLalu, 'bg-slate-300']].map(([label, nilai, kelasBar]) => (
                        <div key={label}>
                            <div className="mb-1 flex justify-between">
                                <span className="font-medium text-slate-500">{label}</span>
                                <b className="font-semibold text-slate-900 tabular-nums">{angka(nilai)}</b>
                            </div>
                            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                                <div className={`bar-tumbuh h-full rounded-full ${kelasBar}`} style={{ width: `${(nilai / maks) * 100}%` }} />
                            </div>
                        </div>
                    ))}
                </div>
            </article>
        </section>
    );
}
