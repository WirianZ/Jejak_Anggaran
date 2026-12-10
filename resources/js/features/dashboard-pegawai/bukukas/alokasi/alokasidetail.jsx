import { useMemo, useState } from 'react';
import { ArrowLeft, Eye } from 'lucide-react';
import FilterSelect from '../../../../components/ui/filterselect';
import { ProgressBar, SimpleBars } from '../charts';
import { IKON_SEKTOR } from '../ikonbukukas';
import { JenisBadge } from '../kas/kastable';
import { BULAN, persen, rupiah, tanggalIndo } from '../../shared/bukukasformat';
import { kelasInput } from '../../pengaduan/formkolom';

const kartu = 'rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6';
const STATUS_KEGIATAN = { Selesai: 'bg-[#DCFCE7] text-[#166534] ring-[#BBF7D0]', Berjalan: 'bg-[#DBEAFE] text-[#1D4ED8] ring-[#BFDBFE]', Direncanakan: 'bg-[#F1F5F9] text-[#475569] ring-[#E2E8F0]' };

// Halaman detail satu sektor. `s` dari ringkasSektor(); `transaksi` = transaksi tahun terpilih.
export default function AlokasiDetail({ s, transaksi, kegiatan = [], riwayatAnggaran = [], tahun, onKembali, onDetailTransaksi }) {
    const Ikon = IKON_SEKTOR[s.id];
    const [kategori, setKategori] = useState('semua');
    const [dari, setDari] = useState('');
    const [sampai, setSampai] = useState('');

    const trxSektor = useMemo(() => transaksi.filter((t) => t.jenis === 'pengeluaran' && t.sektor === s.id).sort((a, b) => b.tanggal.localeCompare(a.tanggal)), [transaksi, s.id]);
    const kategoriAda = [...new Set(trxSektor.map((t) => t.kategori))];
    const tersaring = trxSektor.filter((t) => (kategori === 'semua' || t.kategori === kategori) && (!dari || t.tanggal >= dari) && (!sampai || t.tanggal <= sampai));

    const perBulan = useMemo(() => {
        const akhir = trxSektor.length ? Math.max(...trxSektor.map((t) => Number(t.tanggal.slice(5, 7)))) : 0;
        return BULAN.slice(0, akhir).map((label, i) => ({ label, nilai: trxSektor.filter((t) => Number(t.tanggal.slice(5, 7)) - 1 === i).reduce((a, t) => a + t.jumlah, 0) }));
    }, [trxSektor]);

    return (
        <div className="space-y-5">
            <button type="button" onClick={onKembali} className="inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-cta hover:underline focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />Kembali ke Alokasi Anggaran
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
                    <div><dt className="text-xs text-muted">Total anggaran</dt><dd className="mt-0.5 text-lg font-bold text-navy">{rupiah(s.total)}</dd></div>
                    <div><dt className="text-xs text-muted">Dana digunakan</dt><dd className="mt-0.5 text-lg font-bold text-navy">{rupiah(s.digunakan)}</dd></div>
                    <div><dt className="text-xs text-muted">Sisa anggaran</dt><dd className={`mt-0.5 text-lg font-bold ${s.sisa < 0 ? 'text-alert' : 'text-navy'}`}>{rupiah(s.sisa)}</dd></div>
                    <div><dt className="text-xs text-muted">Persentase penggunaan</dt><dd className="mt-0.5 text-lg font-bold text-navy">{persen(s.digunakan, s.total)}</dd></div>
                </dl>
                <div className="mt-4"><ProgressBar nilai={s.persen} warna={s.warna} melebihi={s.melebihi} label={`Penggunaan ${s.nama}`} /></div>
            </header>

            <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
                <div className="min-w-0 space-y-5">
                    <section aria-labelledby="judul-grafik-sektor" className={kartu}>
                        <h3 id="judul-grafik-sektor" className="mb-3 text-sm font-bold text-navy">Penggunaan dana per bulan</h3>
                        {perBulan.length === 0 ? <p className="py-8 text-center text-sm text-muted">Belum ada pengeluaran pada sektor ini.</p> : <SimpleBars data={perBulan} warna={s.warna} nama="Dana digunakan" judul={`Penggunaan dana ${s.nama} per bulan`} />}
                    </section>

                    <section aria-labelledby="judul-trx-sektor" className={kartu}>
                        <h3 id="judul-trx-sektor" className="text-sm font-bold text-navy">Transaksi terkait ({tersaring.length})</h3>
                        <div className="mt-3 grid gap-3 sm:grid-cols-3">
                            <FilterSelect label="Kategori" value={kategori} onChange={setKategori} options={[{ value: 'semua', label: 'Semua kategori' }, ...kategoriAda.map((k) => ({ value: k, label: k }))]} />
                            <input type="date" value={dari} max={sampai || undefined} onChange={(e) => setDari(e.target.value)} aria-label="Dari tanggal" className={`${kelasInput(false)} h-10 !py-0`} />
                            <input type="date" value={sampai} min={dari || undefined} onChange={(e) => setSampai(e.target.value)} aria-label="Sampai tanggal" className={`${kelasInput(false)} h-10 !py-0`} />
                        </div>
                        {tersaring.length === 0 ? (
                            <p className="py-8 text-center text-sm text-muted">Tidak ada transaksi pada filter ini.</p>
                        ) : (
                            <ul className="mt-3 divide-y divide-line">
                                {tersaring.map((t) => (
                                    <li key={t.id} className="flex items-center gap-3 py-3">
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-[13px] font-semibold text-navy">{t.nama}</p>
                                            <p className="text-xs text-muted"><span className="font-mono">{t.id}</span> · {tanggalIndo(t.tanggal)} · {t.kategori}</p>
                                        </div>
                                        <span className="shrink-0 text-[13px] font-bold text-[#C2410C]">{rupiah(t.jumlah)}</span>
                                        <button type="button" onClick={() => onDetailTransaksi(t.id)} aria-label={`Detail transaksi ${t.id}`} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-edge text-body hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary"><Eye className="h-4 w-4" aria-hidden="true" /></button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                </div>

                <div className="min-w-0 space-y-5">
                    <section aria-labelledby="judul-kegiatan" className={kartu}>
                        <h3 id="judul-kegiatan" className="text-sm font-bold text-navy">Kegiatan terkait</h3>
                        {kegiatan.length === 0 ? <p className="mt-2 text-sm text-muted">Belum ada kegiatan.</p> : (
                            <ul className="mt-3 space-y-3">
                                {kegiatan.map((k) => (
                                    <li key={k.nama} className="flex items-start justify-between gap-3">
                                        <div className="min-w-0"><p className="text-[13px] font-semibold leading-snug text-navy">{k.nama}</p><p className="text-xs text-muted">{k.periode}</p></div>
                                        <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${STATUS_KEGIATAN[k.status]}`}>{k.status}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                    <section aria-labelledby="judul-riwayat-anggaran" className={kartu}>
                        <h3 id="judul-riwayat-anggaran" className="text-sm font-bold text-navy">Riwayat perubahan anggaran</h3>
                        {riwayatAnggaran.length === 0 ? <p className="mt-2 text-sm text-muted">Tidak ada perubahan anggaran tercatat.</p> : (
                            <ol className="mt-3 space-y-3 border-l border-line pl-4">
                                {[...riwayatAnggaran].reverse().map((r) => (
                                    <li key={r.tanggal + r.keterangan} className="relative">
                                        <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-white" aria-hidden="true" />
                                        <p className="text-[13px] leading-snug text-navy">{r.keterangan}</p>
                                        <p className="text-xs text-muted">{tanggalIndo(r.tanggal)}</p>
                                    </li>
                                ))}
                            </ol>
                        )}
                    </section>
                </div>
            </div>
        </div>
    );
}
