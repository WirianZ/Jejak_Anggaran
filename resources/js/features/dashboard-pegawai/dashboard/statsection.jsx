import { CircleCheckBig, Clock, FileText, RefreshCw, TrendingDown, TrendingUp } from 'lucide-react';
import CountUp from '../../../components/ui/countup';
import { Cincin, Sparkline } from './grafik';
import { angka, panel } from './gaya';

// Kerangka satu kartu: bersih, soft, border tipis dengan aksen hover lembut.
function Kartu({ ikon: Ikon, label, nilai, satuan, chip, warnaNilai = 'text-slate-900', children }) {
    return (
        <article className={`${panel} flex flex-col justify-between p-4 transition-all duration-200 hover:border-blue-300 hover:shadow-md 2xl:p-5`}>
            <div>
                <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate text-[11px] font-bold uppercase tracking-wider text-slate-500">{label}</h3>
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl border ${chip}`}>
                        <Ikon className="h-4 w-4" aria-hidden="true" />
                    </span>
                </div>
                <div className="mt-2 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                    <p className={`text-2xl font-extrabold leading-none tracking-tight tabular-nums xl:text-[26px] 2xl:text-3xl ${warnaNilai}`}>
                        <CountUp to={nilai} duration={900} />
                    </p>
                    {satuan && <span className="text-[11px] font-semibold text-slate-400">{satuan}</span>}
                </div>
            </div>
            <div className="mt-3.5 border-t border-slate-100 pt-3">{children}</div>
        </article>
    );
}

const persen = (a, b) => (b > 0 ? Math.round((a / b) * 100) : 0);

// Empat kartu statistik, masing-masing dengan indikator visual yang ringkas dan seragam.
export default function StatSection({ statistik: s, analitik: a }) {
    const tren = (a?.tren ?? []).map((t) => t.jumlah);
    const delta = a && a.bulanLalu > 0 ? Math.round(((a.bulanIni - a.bulanLalu) / a.bulanLalu) * 100) : null;
    const naik = delta !== null && delta >= 0;
    const diverifikasi = s.diverifikasi ?? 0;
    const ttd = s.ttd ?? 0;
    const proses = diverifikasi + ttd;

    return (
        <section aria-label="Statistik pengajuan surat" className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
            <Kartu ikon={FileText} label="Total Pengajuan Surat" nilai={s.total} satuan="berkas" chip="border-blue-200/70 bg-blue-50 text-blue-600">
                <Sparkline nilai={tren} className="h-9 w-full" />
                <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                    <span>Bulan ini <b className="font-semibold text-slate-800 tabular-nums">{angka(a?.bulanIni)}</b></span>
                    {delta !== null && (
                        <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${naik ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-rose-200 bg-rose-50 text-rose-700'}`}>
                            {naik ? <TrendingUp className="h-3 w-3" aria-hidden="true" /> : <TrendingDown className="h-3 w-3" aria-hidden="true" />}
                            {naik ? '+' : ''}{delta}%
                        </span>
                    )}
                </div>
            </Kartu>

            <Kartu ikon={Clock} label="Menunggu Verifikasi" nilai={s.menunggu} satuan="antrean" warnaNilai="text-amber-600" chip="border-amber-200/70 bg-amber-50 text-amber-600">
                <div className="flex items-center gap-3">
                    <Cincin persen={persen(s.menunggu, s.total)} warna="#F59E0B" trek="#F1F5F9" ukuran={54} tebal={8}>
                        <span className="text-[11px] font-extrabold text-slate-800 tabular-nums">{persen(s.menunggu, s.total)}%</span>
                    </Cincin>
                    <div className="min-w-0 text-[11px] text-slate-500">
                        <p className="leading-snug">dari total pengajuan</p>
                        {(a?.terlambat ?? 0) > 0
                            ? <p className="mt-1 inline-block rounded-full border border-rose-200 bg-rose-50 px-2 py-0.5 text-[10px] font-semibold text-rose-700">{a.terlambat} lewat 3 hari</p>
                            : <p className="mt-1 inline-block rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">Tepat waktu</p>}
                    </div>
                </div>
            </Kartu>

            <Kartu ikon={RefreshCw} label="Sedang Diproses" nilai={s.diproses} satuan="berkas" warnaNilai="text-blue-600" chip="border-indigo-200/70 bg-indigo-50 text-indigo-600">
                <div className="flex h-2 gap-1 overflow-hidden rounded-full bg-slate-100" role="img" aria-label={`${diverifikasi} terverifikasi dan ${ttd} menunggu tanda tangan`}>
                    {proses > 0 && <span className="bar-tumbuh h-full rounded-full bg-blue-600" style={{ width: `${(diverifikasi / proses) * 100}%` }} />}
                    {proses > 0 && <span className="bar-tumbuh h-full rounded-full bg-indigo-500" style={{ width: `${(ttd / proses) * 100}%`, '--d': '120ms' }} />}
                </div>
                <div className="mt-2.5 space-y-1 text-[11px] text-slate-500">
                    <p className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-blue-600" aria-hidden="true" />Terverifikasi <b className="ml-auto font-semibold text-slate-800 tabular-nums">{angka(diverifikasi)}</b></p>
                    <p className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-indigo-500" aria-hidden="true" />Menunggu TTD <b className="ml-auto font-semibold text-slate-800 tabular-nums">{angka(ttd)}</b></p>
                </div>
            </Kartu>

            <Kartu ikon={CircleCheckBig} label="Surat Selesai" nilai={s.selesai} satuan="terbit" warnaNilai="text-emerald-600" chip="border-emerald-200/70 bg-emerald-50 text-emerald-600">
                <div className="flex items-center gap-3">
                    <Cincin persen={persen(s.selesai, s.total)} warna="#10B981" trek="#F1F5F9" ukuran={54} tebal={8}>
                        <span className="text-[11px] font-extrabold text-slate-800 tabular-nums">{persen(s.selesai, s.total)}%</span>
                    </Cincin>
                    <p className="text-[11px] leading-snug text-slate-500">pengajuan sudah terbit sebagai surat resmi</p>
                </div>
            </Kartu>
        </section>
    );
}
