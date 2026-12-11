import { ReceiptText, TriangleAlert } from 'lucide-react';
import EmptyState from '../../../components/ui/emptystate';
import { persen, rupiah, tanggalIndo } from './proyekformat';

function Angka({ label, nilai, warna = 'text-navy' }) {
    return (
        <div className="rounded-xl bg-surface p-4">
            <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</dt>
            <dd className={`mt-1 text-lg font-bold tracking-[-0.01em] sm:text-xl ${warna}`}>{nilai}</dd>
        </div>
    );
}

// Tab Anggaran: ringkasan, grafik batang (CSS murni, tanpa library), dan tabel rincian penggunaan dana.
export default function ProyekBudget({ proyek: p }) {
    const sisa = Math.max(0, p.anggaran - p.terpakai);
    const pakai = persen(p.terpakai, p.anggaran);
    const tercatat = p.rincian.reduce((a, r) => a + r.jumlah, 0);
    const belumDirinci = p.terpakai - tercatat;

    const perKategori = Object.entries(
        p.rincian.reduce((acc, r) => ({ ...acc, [r.kategori]: (acc[r.kategori] ?? 0) + r.jumlah }), {}),
    ).sort((a, b) => b[1] - a[1]);
    const terbesar = perKategori[0]?.[1] ?? 1;

    // Serapan jauh di atas progres fisik patut dicermati pegawai (dan auditor).
    const janggal = pakai - p.progres >= 15 && p.status !== 'selesai';

    return (
        <div className="space-y-5">
            <section className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
                <dl className="grid gap-3 sm:grid-cols-3">
                    <Angka label="Total anggaran" nilai={rupiah(p.anggaran)} />
                    <Angka label="Dana digunakan" nilai={rupiah(p.terpakai)} warna="text-cta" />
                    <Angka label="Sisa anggaran" nilai={rupiah(sisa)} warna="text-[#15803D]" />
                </dl>

                <div className="mt-5 space-y-1.5">
                    <div className="flex items-center justify-between text-[13px]">
                        <span className="font-semibold text-navy">Penggunaan anggaran</span>
                        <span className="font-bold text-navy">{pakai}%</span>
                    </div>
                    <div role="img" aria-label={`Terpakai ${pakai} persen, sisa ${100 - pakai} persen`} className="flex h-4 overflow-hidden rounded-full bg-[#DCFCE7]">
                        <div className="h-full bg-cta transition-[width] duration-500" style={{ width: `${pakai}%` }} />
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted">
                        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-cta" aria-hidden="true" />Terpakai</span>
                        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#BBF7D0]" aria-hidden="true" />Sisa</span>
                    </div>
                </div>

                {janggal && (
                    <p role="note" className="mt-4 flex items-start gap-2 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-3.5 py-3 text-[13px] leading-relaxed text-[#92400E]">
                        <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        Serapan anggaran ({pakai}%) lebih tinggi dari progres fisik ({p.progres}%). Pastikan bukti pekerjaan sesuai dengan dana yang digunakan.
                    </p>
                )}
            </section>

            <div className="grid gap-5 lg:grid-cols-3">
                <section className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6 lg:col-span-1">
                    <h2 className="text-base font-bold text-navy">Belanja per kategori</h2>
                    {perKategori.length === 0 ? (
                        <p className="mt-3 text-sm text-muted">Belum ada rincian untuk digrafikkan.</p>
                    ) : (
                        <ul className="mt-4 space-y-3">
                            {perKategori.map(([nama, jumlah]) => (
                                <li key={nama}>
                                    <div className="flex items-center justify-between gap-2 text-[13px]">
                                        <span className="font-semibold text-navy">{nama}</span>
                                        <span className="text-muted">{persen(jumlah, tercatat)}%</span>
                                    </div>
                                    <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-[#E8EEF5]" role="img" aria-label={`${nama}: ${rupiah(jumlah)}`}>
                                        <div className="h-full rounded-full bg-primary-dark" style={{ width: `${(jumlah / terbesar) * 100}%` }} />
                                    </div>
                                    <p className="mt-0.5 text-xs text-muted">{rupiah(jumlah)}</p>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>

                <section className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm lg:col-span-2">
                    <div className="border-b border-line px-5 py-4 sm:px-6">
                        <h2 className="text-base font-bold text-navy">Rincian penggunaan dana</h2>
                    </div>
                    {p.rincian.length === 0 ? (
                        <EmptyState ikon={ReceiptText} judul="Belum ada rincian" deskripsi="Rincian penggunaan dana akan tampil di sini setelah dicatat." />
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[34rem] text-left text-sm">
                                <caption className="sr-only">Rincian penggunaan dana proyek</caption>
                                <thead>
                                    <tr className="border-b border-line bg-surface text-xs uppercase tracking-wide text-muted">
                                        <th scope="col" className="px-5 py-3 font-semibold sm:px-6">Tanggal</th>
                                        <th scope="col" className="px-3 py-3 font-semibold">Uraian</th>
                                        <th scope="col" className="px-3 py-3 font-semibold">Kategori</th>
                                        <th scope="col" className="px-5 py-3 text-right font-semibold sm:px-6">Jumlah</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-line">
                                    {p.rincian.map((r) => (
                                        <tr key={r.id}>
                                            <td className="whitespace-nowrap px-5 py-3 text-body sm:px-6">{tanggalIndo(r.tanggal)}</td>
                                            <td className="px-3 py-3 font-medium text-navy">{r.uraian}</td>
                                            <td className="px-3 py-3"><span className="rounded-full bg-soft px-2.5 py-1 text-xs font-semibold text-cta">{r.kategori}</span></td>
                                            <td className="whitespace-nowrap px-5 py-3 text-right font-semibold text-navy sm:px-6">{rupiah(r.jumlah)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                                <tfoot>
                                    <tr className="border-t border-line bg-surface">
                                        <th scope="row" colSpan={3} className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-muted sm:px-6">Total tercatat</th>
                                        <td className="whitespace-nowrap px-5 py-3 text-right font-bold text-navy sm:px-6">{rupiah(tercatat)}</td>
                                    </tr>
                                    {belumDirinci !== 0 && (
                                        <tr className="bg-surface">
                                            <th scope="row" colSpan={3} className="px-5 pb-3 text-right text-xs font-semibold uppercase tracking-wide text-muted sm:px-6">{belumDirinci > 0 ? 'Belum dirinci' : 'Rincian melebihi dana digunakan'}</th>
                                            <td className={`whitespace-nowrap px-5 pb-3 text-right font-semibold sm:px-6 ${belumDirinci > 0 ? 'text-[#92400E]' : 'text-alert'}`}>{rupiah(Math.abs(belumDirinci))}</td>
                                        </tr>
                                    )}
                                </tfoot>
                            </table>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}
