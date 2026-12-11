import { CircleCheckBig, Clock, FileText, RefreshCw, TrendingDown, TrendingUp } from 'lucide-react';
import CountUp from '../../../components/ui/countup';
import { Cincin, Sparkline } from './grafik';
import { angka, panel } from './gaya';

// Kerangka satu kartu: cahaya warna di sudut, chip ikon, label, angka besar, lalu isi khusus (grafik mini).
function Kartu({ ikon: Ikon, label, nilai, glow, chip, children }) {
    return (
        <article className={`${panel} group relative overflow-hidden p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg`}>
            <span className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-60 blur-2xl transition-opacity group-hover:opacity-90 ${glow}`} aria-hidden="true" />
            <div className="relative">
                <div className="flex items-center gap-2.5">
                    <span className={`grid h-9 w-9 place-items-center rounded-xl ${chip}`}><Ikon className="h-[18px] w-[18px]" aria-hidden="true" /></span>
                    <h3 className="text-[13px] font-bold leading-tight text-navy">{label}</h3>
                </div>
                <p className="mt-3 text-4xl font-extrabold leading-none tracking-[-0.03em] text-navy"><CountUp to={nilai} duration={900} /></p>
                {children}
            </div>
        </article>
    );
}

const persen = (a, b) => (b > 0 ? Math.round((a / b) * 100) : 0);

// Empat kartu statistik, masing-masing dengan grafik mini yang berbeda:
// total (garis tren), menunggu (cincin + penanda terlambat), diproses (batang dua tahap), selesai (cincin keberhasilan).
export default function StatSection({ statistik: s, analitik: a }) {
    const tren = (a?.tren ?? []).map((t) => t.jumlah);
    const delta = a && a.bulanLalu > 0 ? Math.round(((a.bulanIni - a.bulanLalu) / a.bulanLalu) * 100) : null;
    const naik = delta !== null && delta >= 0;
    const diverifikasi = s.diverifikasi ?? 0;
    const ttd = s.ttd ?? 0;
    const proses = diverifikasi + ttd;

    return (
        <section aria-label="Statistik pengajuan surat" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Kartu ikon={FileText} label="Total Pengajuan Surat" nilai={s.total} glow="bg-[#60A5FA]" chip="bg-[#DBEAFE] text-[#1D4ED8]">
                <Sparkline nilai={tren} className="mt-3 h-10 w-full" />
                <div className="mt-2 flex flex-wrap items-center gap-x-2 text-xs text-body">
                    <span>Bulan ini <b className="text-navy">{angka(a?.bulanIni)}</b></span>
                    {delta !== null && (
                        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-bold ${naik ? 'bg-[#DCFCE7] text-[#166534]' : 'bg-[#FEE2E2] text-[#991B1B]'}`}>
                            {naik ? <TrendingUp className="h-3 w-3" aria-hidden="true" /> : <TrendingDown className="h-3 w-3" aria-hidden="true" />}
                            {naik ? '+' : ''}{delta}%
                        </span>
                    )}
                </div>
            </Kartu>

            <Kartu ikon={Clock} label="Menunggu Verifikasi" nilai={s.menunggu} glow="bg-[#FCD34D]" chip="bg-[#FEF3C7] text-[#92400E]">
                <div className="mt-3 flex items-center gap-4">
                    <Cincin persen={persen(s.menunggu, s.total)} warna="#F59E0B" trek="#FEF3C7" ukuran={72} tebal={11}>
                        <span className="text-sm font-extrabold text-navy">{persen(s.menunggu, s.total)}%</span>
                    </Cincin>
                    <div className="min-w-0 text-xs text-body">
                        <p>dari seluruh pengajuan</p>
                        {(a?.terlambat ?? 0) > 0
                            ? <p className="mt-1.5 inline-block rounded-full bg-[#FEE2E2] px-2 py-0.5 font-bold text-[#991B1B]">{a.terlambat} lewat 3 hari</p>
                            : <p className="mt-1.5 inline-block rounded-full bg-[#DCFCE7] px-2 py-0.5 font-bold text-[#166534]">Semua tepat waktu</p>}
                    </div>
                </div>
            </Kartu>

            <Kartu ikon={RefreshCw} label="Sedang Diproses" nilai={s.diproses} glow="bg-[#A78BFA]" chip="bg-[#EDE9FE] text-[#5B33C4]">
                <div className="mt-4 flex h-3 gap-1 overflow-hidden rounded-full bg-[#E2E8F0]" role="img" aria-label={`${diverifikasi} terverifikasi dan ${ttd} menunggu tanda tangan`}>
                    {proses > 0 && <span className="bar-tumbuh h-full rounded-full bg-[#3B82F6]" style={{ width: `${(diverifikasi / proses) * 100}%` }} />}
                    {proses > 0 && <span className="bar-tumbuh h-full rounded-full bg-[#8B5CF6]" style={{ width: `${(ttd / proses) * 100}%`, '--d': '120ms' }} />}
                </div>
                <div className="mt-2.5 space-y-1 text-xs text-body">
                    <p className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#3B82F6]" aria-hidden="true" />Terverifikasi <b className="ml-auto text-navy">{angka(diverifikasi)}</b></p>
                    <p className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#8B5CF6]" aria-hidden="true" />Menunggu TTD <b className="ml-auto text-navy">{angka(ttd)}</b></p>
                </div>
            </Kartu>

            <Kartu ikon={CircleCheckBig} label="Surat Selesai" nilai={s.selesai} glow="bg-[#86EFAC]" chip="bg-[#DCFCE7] text-[#166534]">
                <div className="mt-3 flex items-center gap-4">
                    <Cincin persen={persen(s.selesai, s.total)} warna="#22C55E" trek="#DCFCE7" ukuran={72} tebal={11}>
                        <span className="text-sm font-extrabold text-navy">{persen(s.selesai, s.total)}%</span>
                    </Cincin>
                    <p className="text-xs text-body">pengajuan sudah terbit sebagai surat resmi</p>
                </div>
            </Kartu>
        </section>
    );
}
