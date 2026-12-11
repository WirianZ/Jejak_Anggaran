import { Link } from '@inertiajs/react';
import { ArrowRight, CalendarCheck, PartyPopper, TrendingDown, TrendingUp, TriangleAlert } from 'lucide-react';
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
        <section aria-label="Sorotan" className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
            {terlama ? (
                <article className="relative overflow-hidden rounded-3xl border border-[#FDE68A] bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7]/70 p-5 shadow-sm sm:p-6">
                    <TriangleAlert className="pointer-events-none absolute -right-4 -top-4 h-28 w-28 text-[#F59E0B] opacity-[0.12]" aria-hidden="true" />
                    <div className="relative flex flex-wrap items-start justify-between gap-4">
                        <div className="min-w-0">
                            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#92400E]">
                                <TriangleAlert className="h-4 w-4" aria-hidden="true" />Perlu perhatian
                            </p>
                            <h2 className="mt-2 text-lg font-bold tracking-[-0.01em] text-navy">
                                {a.terlambat > 0 ? `${a.terlambat} pengajuan menunggu lebih dari 3 hari` : `${menunggu} pengajuan menunggu verifikasi`}
                            </h2>
                            <p className="mt-1 text-sm text-body">Yang paling lama menunggu sudah <b className="text-navy">{terlama.hari} hari</b>.</p>
                        </div>
                        <Link href={URL_MENUNGGU} className="text-[13px] font-bold text-[#92400E] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]">Lihat semua yang menunggu</Link>
                    </div>
                    <div className="relative mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/80 p-4 ring-1 ring-[#FDE68A]">
                        <div className="min-w-0">
                            <p className="truncate font-bold text-navy">{terlama.pemohon}</p>
                            <p className="truncate text-[13px] text-body">{terlama.jenis} · <span className="font-mono text-xs">{terlama.nomor}</span></p>
                            <div className="mt-1.5"><SuratStatusBadge status={terlama.status} /></div>
                        </div>
                        <Link href={`/dashboard/pegawai/manajemen-surat/${terlama.id}`} className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#92400E] px-4 text-sm font-bold text-white transition-colors hover:bg-[#78350F] focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2">
                            Proses sekarang<ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                    </div>
                </article>
            ) : (
                <article className="relative overflow-hidden rounded-3xl border border-[#BBF7D0] bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7]/70 p-5 shadow-sm sm:p-6">
                    <PartyPopper className="pointer-events-none absolute -right-3 -top-3 h-28 w-28 text-[#22C55E] opacity-[0.14]" aria-hidden="true" />
                    <p className="relative flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#166534]"><PartyPopper className="h-4 w-4" aria-hidden="true" />Semua beres</p>
                    <h2 className="relative mt-2 text-lg font-bold tracking-[-0.01em] text-navy">Tidak ada pengajuan yang menunggu verifikasi</h2>
                    <p className="relative mt-1 text-sm text-body">Pengajuan baru dari warga akan muncul di sini dan di lonceng notifikasi.</p>
                </article>
            )}

            <article className={`${panel} p-5 sm:p-6`}>
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-body"><CalendarCheck className="h-4 w-4" aria-hidden="true" />Bulan ini</p>
                <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="text-4xl font-extrabold leading-none tracking-[-0.03em] text-navy">{angka(a.bulanIni)}</span>
                    <span className="text-sm text-body">pengajuan</span>
                    {delta !== null && (
                        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold ${naik ? 'bg-[#DCFCE7] text-[#166534]' : 'bg-[#FEE2E2] text-[#991B1B]'}`}>
                            {naik ? <TrendingUp className="h-3 w-3" aria-hidden="true" /> : <TrendingDown className="h-3 w-3" aria-hidden="true" />}
                            {naik ? '+' : ''}{delta}%
                        </span>
                    )}
                </div>
                <div className="mt-4 space-y-2.5 text-xs text-body">
                    {[['Bulan ini', a.bulanIni, '#2563EB'], ['Bulan lalu', a.bulanLalu, '#CBD5E1']].map(([label, nilai, warna]) => (
                        <div key={label}>
                            <div className="mb-1 flex justify-between"><span>{label}</span><b className="text-navy">{angka(nilai)}</b></div>
                            <div className="h-2.5 overflow-hidden rounded-full bg-[#E2E8F0]"><div className="bar-tumbuh h-full rounded-full" style={{ width: `${(nilai / maks) * 100}%`, background: warna }} /></div>
                        </div>
                    ))}
                </div>
            </article>
        </section>
    );
}
