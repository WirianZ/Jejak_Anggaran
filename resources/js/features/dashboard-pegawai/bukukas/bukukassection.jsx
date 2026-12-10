import { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import Dialog from '../../../components/ui/dialog';
import ToastStack, { useToast } from '../../../components/ui/toast';
import { ANGGARAN, KEGIATAN_SEKTOR, RIWAYAT_ANGGARAN, TAHUN_ANGGARAN } from '../data/mockbukukas';
import { ringkasKas, ringkasSektor, ringkasSumber, totalSektor, totalSumber, transaksiTahun } from '../shared/bukukashitung';
import { tombolUtama } from '../pengaduan/formkolom';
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
export default function BukuKasSection({ awal, anggaran = ANGGARAN, namaPegawai, contoh }) {
    const { daftar, tambah, ubah, hapus } = useKas(awal, namaPegawai);
    const { toasts, tampil, tutup } = useToast();

    const [tahun, setTahun] = useState(TAHUN_ANGGARAN[0]);
    const [tab, setTab] = useState('kas');
    const [filter, setFilter] = useState(FILTER_AWAL);
    const [sektorId, setSektorId] = useState(null);
    const [sumberId, setSumberId] = useState(null);
    // dialog: { jenis: 'form'|'detail'|'hapus', id? }
    const [dialog, setDialog] = useState(null);
    const [lampiran, setLampiran] = useState(null);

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

    const lapor = (r) => { tampil(r.pesan, r.ok ? 'sukses' : 'galat'); return r.ok; };
    const tutupDialog = () => setDialog(null);
    // Dialog yang ditutup karena dialog lain menggantikannya (mis. Edit dari Detail) tidak boleh menutup yang baru.
    const tutupJika = (jenis) => () => setDialog((d) => (d?.jenis === jenis ? null : d));
    const ubahTahun = (t) => { setTahun(t); setFilter(FILTER_AWAL); setSektorId(null); setSumberId(null); setDialog(null); };
    const pilihTab = (t) => { setTab(t); setSektorId(null); setSumberId(null); };

    const simpan = (d) => {
        const r = dialog.jenis === 'form' && dialog.id ? ubah(dialog.id, d) : tambah(d);
        if (lapor(r)) tutupDialog();
    };

    return (
        <div className="space-y-5">
            <BukuKasHeader tahun={tahun} daftarTahun={TAHUN_ANGGARAN} onTahun={ubahTahun} />
            {contoh && (
                <p role="note" className="rounded-xl border border-dashed border-primary bg-soft px-4 py-2.5 text-[13px] text-body">
                    <strong className="text-navy">Data contoh.</strong> Tambah, ubah, dan hapus transaksi hanya tersimpan di layar ini dan hilang saat halaman dimuat ulang, sampai backend tersambung.
                </p>
            )}
            <BukuKasTabs aktif={tab} onPilih={pilihTab} />

            {tab === 'kas' && (
                <div role="tabpanel" id="panel-kas" aria-labelledby="tab-kas" className="space-y-5">
                    <KasStats ringkas={ringkasKas(trxTahun)} tahun={tahun} />
                    <CashFlowChart transaksi={trxTahun} tahun={tahun} />
                    <section aria-label="Daftar transaksi kas desa" className="rounded-2xl border border-line bg-white shadow-sm">
                        <div className="space-y-4 p-5 sm:p-6">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <h2 className="text-base font-bold text-navy">Transaksi kas desa</h2>
                                <button type="button" onClick={() => setDialog({ jenis: 'form' })} className={tombolUtama}><Plus className="h-4 w-4" aria-hidden="true" />Tambah Transaksi</button>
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
            <HapusKonfirmasi trx={dialog?.jenis === 'hapus' ? trxDialog : null} onBatal={tutupJika('hapus')} onKonfirmasi={() => { if (lapor(hapus(trxDialog.id))) tutupDialog(); }} />
            <LampiranPratinjau lampiran={lampiran} onTutup={() => setLampiran(null)} />

            <ToastStack toasts={toasts} onTutup={tutup} />
        </div>
    );
}
