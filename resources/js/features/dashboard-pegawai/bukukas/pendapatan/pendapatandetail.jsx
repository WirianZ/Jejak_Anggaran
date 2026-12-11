import { useMemo } from 'react';
import { ArrowLeft, Eye } from 'lucide-react';
import { ProgressBar, SimpleBars } from '../charts';
import { IKON_SUMBER } from '../ikonbukukas';
import { BULAN, persen, rupiah, tanggalIndo } from '../../shared/bukukasformat';

const kartu = 'rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6';

// Detail satu sumber pendapatan. `s` dari ringkasSumber(); `transaksi` = transaksi tahun terpilih.
export default function PendapatanDetail({ s, transaksi, tahun, onKembali, onDetailTransaksi }) {
    const Ikon = IKON_SUMBER[s.id];
    const riwayat = useMemo(() => transaksi.filter((t) => t.jenis === 'pemasukan' && t.sumber === s.id).sort((a, b) => b.tanggal.localeCompare(a.tanggal)), [transaksi, s.id]);
    const grafik = [...riwayat].reverse().map((t) => ({ label: `${Number(t.tanggal.slice(8))} ${BULAN[Number(t.tanggal.slice(5, 7)) - 1]}`, nilai: t.jumlah }));

    return (
        <div className="space-y-5">
            <button type="button" onClick={onKembali} className="inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-cta hover:underline focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />Kembali ke Sumber Pendapatan
            </button>

            <header className={kartu}>
                <div className="flex items-start gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-white" style={{ background: s.warna }}><Ikon className="h-6 w-6" aria-hidden="true" /></span>
                    <div className="min-w-0">
                        <h2 className="text-xl font-bold tracking-[-0.01em] text-navy">{s.nama} · {tahun}</h2>
                        <p className="mt-1 text-sm text-body">{s.deskripsi}</p>
                    </div>
                </div>
                <dl className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
                    <div><dt className="text-xs text-muted">Total target</dt><dd className="mt-0.5 text-lg font-bold text-navy">{rupiah(s.rencana)}</dd></div>
                    <div><dt className="text-xs text-muted">Dana diterima</dt><dd className="mt-0.5 text-lg font-bold text-navy">{rupiah(s.diterima)}</dd></div>
                    <div><dt className="text-xs text-muted">Dana belum diterima</dt><dd className="mt-0.5 text-lg font-bold text-navy">{rupiah(s.belum)}</dd></div>
                    <div><dt className="text-xs text-muted">Persentase pencairan</dt><dd className="mt-0.5 text-lg font-bold text-navy">{persen(s.diterima, s.rencana)}</dd></div>
                </dl>
                <div className="mt-4"><ProgressBar nilai={s.pencairan} warna={s.warna} label={`Pencairan ${s.nama}`} /></div>
            </header>

            <section aria-labelledby="judul-grafik-sumber" className={kartu}>
                <h3 id="judul-grafik-sumber" className="mb-3 text-sm font-bold text-navy">Grafik pencairan</h3>
                {grafik.length === 0 ? <p className="py-8 text-center text-sm text-muted">Belum ada penerimaan dana dari sumber ini.</p> : <SimpleBars data={grafik} warna={s.warna} nama="Dana diterima" judul={`Penerimaan dana ${s.nama}`} />}
            </section>

            <section aria-labelledby="judul-riwayat-sumber" className={kartu}>
                <h3 id="judul-riwayat-sumber" className="text-sm font-bold text-navy">Riwayat penerimaan dana ({riwayat.length})</h3>
                {riwayat.length === 0 ? <p className="mt-3 text-sm text-muted">Belum ada penerimaan.</p> : (
                    <ul className="mt-3 divide-y divide-line">
                        {riwayat.map((t) => (
                            <li key={t.id} className="flex items-center gap-3 py-3">
                                <div className="min-w-0 flex-1">
                                    <p className="text-[13px] font-semibold text-navy">{t.nama}</p>
                                    <p className="text-xs text-muted"><time dateTime={t.tanggal}>{tanggalIndo(t.tanggal)}</time> · {t.keterangan || 'Tanpa keterangan'}</p>
                                </div>
                                <span className="shrink-0 text-[13px] font-bold text-[#1D4ED8]">{rupiah(t.jumlah)}</span>
                                <button type="button" onClick={() => onDetailTransaksi(t.id)} aria-label={`Detail transaksi ${t.id}`} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-edge text-body hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary"><Eye className="h-4 w-4" aria-hidden="true" /></button>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    );
}
