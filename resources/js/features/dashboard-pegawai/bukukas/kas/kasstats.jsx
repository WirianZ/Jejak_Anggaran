import { ArrowDownLeft, ArrowUpRight, ReceiptText, Wallet } from 'lucide-react';
import StatKartu from '../statkartu';
import { rupiah, persen } from '../../shared/bukukasformat';

const ikon = (I) => <I className="h-5 w-5" aria-hidden="true" />;

// Empat statistik utama Kas Desa. `ringkas` berasal dari ringkasKas() (shared/bukukashitung.js).
export default function KasStats({ ringkas, tahun }) {
    const periode = `Tahun anggaran ${tahun}`;
    return (
        <section aria-label="Ringkasan kas desa" className="grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 xl:grid-cols-4">
            <StatKartu label="Total Pemasukan" nilai={rupiah(ringkas.pemasukan)} keterangan={periode} tambahan={`${ringkas.jumlahMasuk} transaksi pemasukan`} ikon={ikon(ArrowDownLeft)} warna="bg-[#DBEAFE] text-[#1D4ED8]" />
            <StatKartu label="Total Pengeluaran" nilai={rupiah(ringkas.pengeluaran)} keterangan={periode} tambahan={`${ringkas.jumlahKeluar} transaksi pengeluaran`} ikon={ikon(ArrowUpRight)} warna="bg-[#FFEDD5] text-[#C2410C]" />
            <StatKartu label="Saldo Kas" nilai={rupiah(ringkas.saldo)} keterangan="Pemasukan dikurangi pengeluaran" tambahan={`${persen(ringkas.saldo, ringkas.pemasukan)} dari total pemasukan`} ikon={ikon(Wallet)} warna="bg-[#DCFCE7] text-[#15803D]" nilaiKelas={ringkas.saldo < 0 ? 'text-alert' : 'text-navy'} />
            <StatKartu label="Jumlah Transaksi" nilai={ringkas.jumlah} keterangan={periode} tambahan="Semua pemasukan dan pengeluaran" ikon={ikon(ReceiptText)} />
        </section>
    );
}
