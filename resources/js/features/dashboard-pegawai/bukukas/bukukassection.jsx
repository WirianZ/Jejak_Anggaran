import { useMemo, useState } from 'react';
import { router } from '@inertiajs/react';
import { Info, Plus, Settings2 } from 'lucide-react';
import Dialog from '../../../components/ui/dialog';
import ToastStack, { useToast } from '../../../components/ui/toast';
import { ANGGARAN, KEGIATAN_SEKTOR, RIWAYAT_ANGGARAN, SEKTOR, SUMBER, TAHUN_ANGGARAN } from '../data/mockbukukas';
import { ringkasKas, ringkasSektor, ringkasSumber, totalSektor, totalSumber, transaksiTahun } from '../shared/bukukashitung';
import { kelasInput, tombolSekunder, tombolUtama } from '../pengaduan/formkolom';
import BukuKasHeader from './bukukasheader';
import BukuKasTabs from './bukukastabs';
import useKas from './kas/usekas';
import KasStats from './kas/kasstats';
import KasFilter, { FILTER_AWAL, adaFilter } from './kas/kasfilter';
import KasTable from './kas/kastable';
import CashFlowChart from './kas/cashflowchart';
import TransactionForm from './kas/transactionform';
import TransactionDetail from './kas/transactiondetail';
import HapusKonfirmasi from './kas/hapuskonfirmasi';
import LampiranPratinjau from './kas/lampiranpratinjau';
import AlokasiStats from './alokasi/alokasistats';
import AlokasiGrid from './alokasi/alokasigrid';
import AlokasiChart from './alokasi/alokasichart';
import AlokasiDetail from './alokasi/alokasidetail';
import PendapatanStats from './pendapatan/pendapatanstats';
import PendapatanGrid from './pendapatan/pendapatangrid';
import PendapatanChart from './pendapatan/pendapatanchart';
import PendapatanDetail from './pendapatan/pendapatandetail';

// Inti Buku Kas: tab, tahun anggaran, state transaksi, dan semua dialog.
export default function BukuKasSection({ awal, anggaran = ANGGARAN, daftarTahun, namaPegawai, contoh }) {
    const opsiTahun = Array.isArray(daftarTahun) && daftarTahun.length > 0 ? daftarTahun : TAHUN_ANGGARAN;
    const { toasts, tampil, tutup } = useToast();
    const { daftar, tambah, ubah, hapus } = useKas(
        awal,
        namaPegawai,
        (pesan) => tampil(pesan, 'galat'),
        (pesan) => tampil(pesan, 'sukses'),
    );

    const [tahun, setTahun] = useState(opsiTahun[0]);
    const [tab, setTab] = useState('kas');
    const [filter, setFilter] = useState(FILTER_AWAL);
    const [sektorId, setSektorId] = useState(null);
    const [sumberId, setSumberId] = useState(null);
    // dialog: { jenis: 'form'|'detail'|'hapus'|'pagu', id? }
    const [dialog, setDialog] = useState(null);
    const [lampiran, setLampiran] = useState(null);
    const [formPagu, setFormPagu] = useState(null);
    const [simpanPaguProses, setSimpanPaguProses] = useState(false);

    const trxTahun = useMemo(() => transaksiTahun(daftar, tahun), [daftar, tahun]);
    const ang = anggaran[tahun] ?? { alokasi: {}, target: {} };
    const sektor = useMemo(() => ringkasSektor(trxTahun, ang.alokasi), [trxTahun, ang]);
    const sumber = useMemo(() => ringkasSumber(trxTahun, ang.target), [trxTahun, ang]);
    const sisaSektor = Object.fromEntries(sektor.map((s) => [s.id, s.sisa]));

    const tersaring = useMemo(() => {
        const q = filter.cari.trim().toLowerCase();
        return trxTahun.filter((t) =>
            (filter.jenis === 'semua' || t.jenis === filter.jenis) &&
            (filter.kategori === 'semua' || t.kategori === filter.kategori) &&
            (filter.sumber === 'semua' || t.sumber === filter.sumber) &&
            (!filter.dari || t.tanggal >= filter.dari) && (!filter.sampai || t.tanggal <= filter.sampai) &&
            (!q || t.nama.toLowerCase().includes(q) || t.keterangan.toLowerCase().includes(q)));
    }, [trxTahun, filter]);

    const trxDialog = dialog?.id ? daftar.find((t) => t.id === dialog.id) : null;
    const sektorPilih = sektor.find((s) => s.id === sektorId);
    const sumberPilih = sumber.find((s) => s.id === sumberId);

    const tutupDialog = () => setDialog(null);
    const tutupJika = (jenis) => () => setDialog((d) => (d?.jenis === jenis ? null : d));
    const ubahTahun = (t) => { setTahun(t); setFilter(FILTER_AWAL); setSektorId(null); setSumberId(null); setDialog(null); };
    const pilihTab = (t) => { setTab(t); setSektorId(null); setSumberId(null); };

    const simpan = (d) => {
        if (dialog.jenis === 'form' && dialog.id) {
            ubah(dialog.id, d, (ok) => { if (ok) tutupDialog(); });
        } else {
            tambah(d, (ok) => { if (ok) tutupDialog(); });
        }
    };

    const bukaPagu = () => {
        setFormPagu({
            alokasi: Object.fromEntries(SEKTOR.map((s) => [s.id, String(ang.alokasi?.[s.id] ?? 0)])),
            target: Object.fromEntries(SUMBER.map((s) => [s.id, String(ang.target?.[s.id] ?? 0)])),
        });
        setDialog({ jenis: 'pagu' });
    };

    const simpanPagu = (e) => {
        e.preventDefault();
        setSimpanPaguProses(true);
        router.post(
            '/dashboard/pegawai/buku-kas/anggaran',
            {
                tahun,
                alokasi: Object.fromEntries(Object.entries(formPagu.alokasi).map(([k, v]) => [k, Number(String(v).replace(/\D/g, '')) || 0])),
                target: Object.fromEntries(Object.entries(formPagu.target).map(([k, v]) => [k, Number(String(v).replace(/\D/g, '')) || 0])),
            },
            {
                preserveScroll: true,
                onSuccess: (page) => {
                    tampil(page.props?.flash?.sukses || 'Pagu anggaran disimpan.', 'sukses');
                    tutupDialog();
                },
                onError: (errs) => tampil(Object.values(errs)[0] || 'Gagal menyimpan pagu anggaran.', 'galat'),
                onFinish: () => setSimpanPaguProses(false),
            },
        );
    };

    return (
        <div className="space-y-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="min-w-0 flex-1">
                    <BukuKasHeader tahun={tahun} daftarTahun={opsiTahun} onTahun={ubahTahun} />
                </div>
                {!contoh && (
                    <button
                        type="button"
                        onClick={bukaPagu}
                        className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 sm:h-9 sm:w-auto"
                    >
                        <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Atur Pagu {tahun}
                    </button>
                )}
            </div>
            {contoh && (
                <p role="note" className="flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-amber-800 sm:px-4">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                    <span>
                        <strong className="font-semibold text-amber-900">Data contoh.</strong>{' '}
                        Tambah, ubah, dan hapus transaksi hanya tersimpan di layar ini dan hilang saat halaman dimuat ulang, sampai backend tersambung.
                    </span>
                </p>
            )}
            <BukuKasTabs aktif={tab} onPilih={pilihTab} />

            {tab === 'kas' && (
                <div role="tabpanel" id="panel-kas" aria-labelledby="tab-kas" className="space-y-4 sm:space-y-5">
                    <KasStats ringkas={ringkasKas(trxTahun)} tahun={tahun} />
                    <CashFlowChart transaksi={trxTahun} tahun={tahun} />
                    <section aria-label="Daftar transaksi kas desa" className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="space-y-4 p-4 sm:p-5">
                            <div className="flex flex-col gap-3 border-b border-slate-100 pb-3.5 sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                    <h2 className="text-[15px] font-bold tracking-tight text-slate-900">Transaksi Kas Desa</h2>
                                    <p className="mt-0.5 text-xs text-slate-500">Daftar seluruh pemasukan dan pengeluaran kas tahun {tahun}.</p>
                                </div>
                                <button type="button" onClick={() => setDialog({ jenis: 'form' })} className={`${tombolUtama} w-full shrink-0 sm:w-auto`}>
                                    <Plus className="h-4 w-4" aria-hidden="true" />Tambah Transaksi
                                </button>
                            </div>
                            <KasFilter nilai={filter} onUbah={(p) => setFilter((f) => ({ ...f, ...p }))} onReset={() => setFilter(FILTER_AWAL)} />
                        </div>
                        <KasTable
                            daftar={tersaring} kunciFilter={JSON.stringify(filter) + tahun} adaFilter={adaFilter(filter)} onReset={() => setFilter(FILTER_AWAL)}
                            onDetail={(id) => setDialog({ jenis: 'detail', id })} onEdit={(id) => setDialog({ jenis: 'form', id })} onHapus={(id) => setDialog({ jenis: 'hapus', id })}
                        />
                    </section>
                </div>
            )}

            {tab === 'alokasi' && (
                <div role="tabpanel" id="panel-alokasi" aria-labelledby="tab-alokasi" className="space-y-5">
                    {sektorPilih ? (
                        <AlokasiDetail s={sektorPilih} transaksi={trxTahun} kegiatan={tahun === 2026 ? KEGIATAN_SEKTOR[sektorPilih.id] : []} riwayatAnggaran={RIWAYAT_ANGGARAN[tahun]?.[sektorPilih.id] ?? []} tahun={tahun} onKembali={() => setSektorId(null)} onDetailTransaksi={(id) => setDialog({ jenis: 'detail', id })} />
                    ) : (
                        <>
                            <AlokasiStats total={totalSektor(sektor)} tahun={tahun} />
                            <AlokasiGrid sektor={sektor} onDetail={setSektorId} />
                            <AlokasiChart sektor={sektor} tahun={tahun} />
                        </>
                    )}
                </div>
            )}

            {tab === 'pendapatan' && (
                <div role="tabpanel" id="panel-pendapatan" aria-labelledby="tab-pendapatan" className="space-y-5">
                    {sumberPilih ? (
                        <PendapatanDetail s={sumberPilih} transaksi={trxTahun} tahun={tahun} onKembali={() => setSumberId(null)} onDetailTransaksi={(id) => setDialog({ jenis: 'detail', id })} />
                    ) : (
                        <>
                            <PendapatanStats total={totalSumber(sumber)} tahun={tahun} />
                            <PendapatanGrid sumber={sumber} onDetail={setSumberId} />
                            <PendapatanChart sumber={sumber} tahun={tahun} />
                        </>
                    )}
                </div>
            )}

            <Dialog open={dialog?.jenis === 'form'} onClose={tutupJika('form')} judul={dialog?.id ? `Edit transaksi ${dialog.id}` : 'Tambah transaksi'} lebar="max-w-2xl">
                {dialog?.jenis === 'form' && <TransactionForm awal={trxDialog} tahun={tahun} sisaSektor={sisaSektor} onSimpan={simpan} onBatal={tutupDialog} />}
            </Dialog>
            <Dialog open={dialog?.jenis === 'detail' && !!trxDialog} onClose={tutupJika('detail')} judul="Detail transaksi" lebar="max-w-2xl">
                {trxDialog && dialog?.jenis === 'detail' && <TransactionDetail trx={trxDialog} onPratinjau={setLampiran} onTutup={tutupDialog} onEdit={() => setDialog({ jenis: 'form', id: trxDialog.id })} onHapus={() => setDialog({ jenis: 'hapus', id: trxDialog.id })} />}
            </Dialog>
            <HapusKonfirmasi trx={dialog?.jenis === 'hapus' ? trxDialog : null} onBatal={tutupJika('hapus')} onKonfirmasi={() => hapus(trxDialog.id, (ok) => { if (ok) tutupDialog(); })} />
            <LampiranPratinjau lampiran={lampiran} onTutup={() => setLampiran(null)} />
            <Dialog open={dialog?.jenis === 'pagu' && !!formPagu} onClose={tutupJika('pagu')} judul={`Atur pagu & alokasi TA ${tahun}`} lebar="max-w-xl">
                {formPagu && (
                    <form onSubmit={simpanPagu} className="max-h-[70vh] space-y-4 overflow-y-auto pr-1">
                        <fieldset className="space-y-3 rounded-xl border border-slate-200 p-3.5">
                            <legend className="px-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">Target Sumber Pendapatan</legend>
                            <div className="grid gap-3 sm:grid-cols-2">
                                {SUMBER.map((s) => (
                                    <label key={s.id} className="block space-y-1">
                                        <span className="text-xs font-semibold text-slate-700">{s.nama}</span>
                                        <input
                                            inputMode="numeric"
                                            value={Number(formPagu.target[s.id] || 0).toLocaleString('id-ID')}
                                            onChange={(e) => setFormPagu((p) => ({ ...p, target: { ...p.target, [s.id]: e.target.value.replace(/\D/g, '') } }))}
                                            className={`${kelasInput(false)} h-9 text-xs tabular-nums`}
                                        />
                                    </label>
                                ))}
                            </div>
                        </fieldset>
                        <fieldset className="space-y-3 rounded-xl border border-slate-200 p-3.5">
                            <legend className="px-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">Alokasi Belanja per Sektor</legend>
                            <div className="grid gap-3 sm:grid-cols-2">
                                {SEKTOR.map((s) => (
                                    <label key={s.id} className="block space-y-1">
                                        <span className="text-xs font-semibold text-slate-700">{s.nama}</span>
                                        <input
                                            inputMode="numeric"
                                            value={Number(formPagu.alokasi[s.id] || 0).toLocaleString('id-ID')}
                                            onChange={(e) => setFormPagu((p) => ({ ...p, alokasi: { ...p.alokasi, [s.id]: e.target.value.replace(/\D/g, '') } }))}
                                            className={`${kelasInput(false)} h-9 text-xs tabular-nums`}
                                        />
                                    </label>
                                ))}
                            </div>
                        </fieldset>
                        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                            <button type="button" onClick={tutupDialog} disabled={simpanPaguProses} className={tombolSekunder}>Batal</button>
                            <button type="submit" disabled={simpanPaguProses} className={tombolUtama}>{simpanPaguProses ? 'Menyimpan…' : 'Simpan Pagu'}</button>
                        </div>
                    </form>
                )}
            </Dialog>

            <ToastStack toasts={toasts} onTutup={tutup} />
        </div>
    );
}
