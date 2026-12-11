import { Banknote, CircleCheck, Hourglass, Percent } from 'lucide-react';
import StatKartu from '../statkartu';
import { persen, rupiah } from '../../shared/bukukasformat';

const ikon = (I) => <I className="h-5 w-5" aria-hidden="true" />;

// total = totalSumber() dari shared/bukukashitung.js
export default function PendapatanStats({ total, tahun }) {
    const periode = `Tahun anggaran ${tahun}`;
    return (
        <section aria-label="Ringkasan sumber pendapatan" className="grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 xl:grid-cols-4">
            <StatKartu label="Total Target Pendapatan" nilai={rupiah(total.rencana)} keterangan={periode} tambahan="Gabungan enam sumber" ikon={ikon(Banknote)} warna="bg-[#DBEAFE] text-[#1D4ED8]" />
            <StatKartu label="Total Dana Diterima" nilai={rupiah(total.diterima)} keterangan={periode} tambahan="Dihitung dari transaksi pemasukan" ikon={ikon(CircleCheck)} warna="bg-[#DCFCE7] text-[#15803D]" />
            <StatKartu label="Total Dana Belum Diterima" nilai={rupiah(total.belum)} keterangan="Target dikurangi dana diterima" ikon={ikon(Hourglass)} warna="bg-[#FFEDD5] text-[#C2410C]" />
            <StatKartu label="Persentase Pencairan" nilai={persen(total.diterima, total.rencana, 1)} keterangan="Dana diterima ÷ target" ikon={ikon(Percent)} />
        </section>
    );
}
