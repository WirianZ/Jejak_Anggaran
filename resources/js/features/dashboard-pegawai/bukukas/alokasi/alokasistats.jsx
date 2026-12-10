import { Banknote, Percent, PiggyBank, Wallet } from 'lucide-react';
import StatKartu from '../statkartu';
import { persen, rupiah } from '../../shared/bukukasformat';

const ikon = (I) => <I className="h-5 w-5" aria-hidden="true" />;

// total = totalSektor() dari shared/bukukashitung.js
export default function AlokasiStats({ total, tahun }) {
    const periode = `Tahun anggaran ${tahun}`;
    return (
        <section aria-label="Ringkasan alokasi anggaran" className="grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 xl:grid-cols-4">
            <StatKartu label="Total Anggaran Dialokasikan" nilai={rupiah(total.total)} keterangan={periode} tambahan="Gabungan empat sektor" ikon={ikon(Banknote)} warna="bg-[#DBEAFE] text-[#1D4ED8]" />
            <StatKartu label="Total Dana Digunakan" nilai={rupiah(total.digunakan)} keterangan={periode} tambahan="Dihitung dari transaksi pengeluaran" ikon={ikon(Wallet)} warna="bg-[#FFEDD5] text-[#C2410C]" />
            <StatKartu label="Total Sisa Anggaran" nilai={rupiah(total.sisa)} keterangan="Alokasi dikurangi dana digunakan" ikon={ikon(PiggyBank)} warna="bg-[#DCFCE7] text-[#15803D]" nilaiKelas={total.sisa < 0 ? 'text-alert' : 'text-navy'} />
            <StatKartu label="Persentase Penggunaan" nilai={persen(total.digunakan, total.total, 1)} keterangan="Dana digunakan ÷ alokasi" ikon={ikon(Percent)} />
        </section>
    );
}
