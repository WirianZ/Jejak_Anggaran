import { Banknote, CircleCheck, Hourglass, Percent } from 'lucide-react';
import StatKartu from '../statkartu';
import { persen, rupiah } from '../../shared/bukukasformat';

const ikon = (I) => <I className="h-4 w-4" aria-hidden="true" />;

// total = totalSumber() dari shared/bukukashitung.js
export default function PendapatanStats({ total, tahun }) {
    const periode = `Tahun anggaran ${tahun}`;
    return (
        <section aria-label="Ringkasan sumber pendapatan" className="grid grid-cols-1 gap-3 min-[520px]:grid-cols-2 sm:gap-3.5 xl:grid-cols-4">
            <StatKartu label="Target Pendapatan" nilai={rupiah(total.rencana)} keterangan={periode} tambahan="Gabungan enam sumber" ikon={ikon(Banknote)} warna="border-blue-200/80 bg-blue-50 text-blue-600" />
            <StatKartu label="Dana Diterima" nilai={rupiah(total.diterima)} keterangan={periode} tambahan="Dari transaksi pemasukan" ikon={ikon(CircleCheck)} warna="border-emerald-200/80 bg-emerald-50 text-emerald-600" nilaiKelas="text-emerald-700" />
            <StatKartu label="Belum Diterima" nilai={rupiah(total.belum)} keterangan="Target dikurangi realisasi" ikon={ikon(Hourglass)} warna="border-orange-200/80 bg-orange-50 text-orange-600" nilaiKelas="text-orange-700" />
            <StatKartu label="Persentase Cair" nilai={persen(total.diterima, total.rencana, 1)} keterangan="Dana diterima ÷ target" ikon={ikon(Percent)} warna="border-slate-200/80 bg-slate-50 text-slate-600" />
        </section>
    );
}
