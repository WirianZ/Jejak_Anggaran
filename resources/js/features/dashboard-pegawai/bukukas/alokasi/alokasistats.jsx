import { Banknote, Percent, PiggyBank, Wallet } from 'lucide-react';
import StatKartu from '../statkartu';
import { persen, rupiah } from '../../shared/bukukasformat';

const ikon = (I) => <I className="h-4 w-4" aria-hidden="true" />;

// total = totalSektor() dari shared/bukukashitung.js
export default function AlokasiStats({ total, tahun }) {
    const periode = `Tahun anggaran ${tahun}`;
    return (
        <section aria-label="Ringkasan alokasi anggaran" className="grid grid-cols-1 gap-3 min-[520px]:grid-cols-2 sm:gap-3.5 xl:grid-cols-4">
            <StatKartu label="Anggaran Dialokasikan" nilai={rupiah(total.total)} keterangan={periode} tambahan="Gabungan empat sektor" ikon={ikon(Banknote)} warna="border-blue-200/80 bg-blue-50 text-blue-600" />
            <StatKartu label="Dana Digunakan" nilai={rupiah(total.digunakan)} keterangan={periode} tambahan="Dari transaksi pengeluaran" ikon={ikon(Wallet)} warna="border-orange-200/80 bg-orange-50 text-orange-600" nilaiKelas="text-orange-700" />
            <StatKartu label="Sisa Anggaran" nilai={rupiah(total.sisa)} keterangan="Alokasi dikurangi penggunaan" ikon={ikon(PiggyBank)} warna="border-emerald-200/80 bg-emerald-50 text-emerald-600" nilaiKelas={total.sisa < 0 ? 'text-rose-600' : 'text-emerald-700'} />
            <StatKartu label="Persentase Serapan" nilai={persen(total.digunakan, total.total, 1)} keterangan="Dana digunakan ÷ alokasi" ikon={ikon(Percent)} warna="border-slate-200/80 bg-slate-50 text-slate-600" />
        </section>
    );
}
