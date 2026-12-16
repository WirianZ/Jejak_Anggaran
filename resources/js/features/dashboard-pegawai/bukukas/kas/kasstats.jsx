import { ArrowDownLeft, ArrowUpRight, ReceiptText, Wallet } from 'lucide-react';
import StatKartu from '../statkartu';
import { persen, rupiah } from '../../shared/bukukasformat';

const ikon = (I) => <I className="h-4 w-4" aria-hidden="true" />;

// Empat statistik utama Kas Desa. `ringkas` berasal dari ringkasKas() (shared/bukukashitung.js).
export default function KasStats({ ringkas, tahun }) {
    const periode = `Tahun anggaran ${tahun}`;
    return (
        <section aria-label="Ringkasan kas desa" className="grid grid-cols-1 gap-3 min-[520px]:grid-cols-2 sm:gap-3.5 xl:grid-cols-4">
            <StatKartu label="Total Pemasukan" nilai={rupiah(ringkas.pemasukan)} keterangan={periode} tambahan={`${ringkas.jumlahMasuk} transaksi pemasukan`} ikon={ikon(ArrowDownLeft)} warna="border-blue-200/80 bg-blue-50 text-blue-600" nilaiKelas="text-blue-700" />
            <StatKartu label="Total Pengeluaran" nilai={rupiah(ringkas.pengeluaran)} keterangan={periode} tambahan={`${ringkas.jumlahKeluar} transaksi pengeluaran`} ikon={ikon(ArrowUpRight)} warna="border-orange-200/80 bg-orange-50 text-orange-600" nilaiKelas="text-orange-700" />
            <StatKartu label="Saldo Kas" nilai={rupiah(ringkas.saldo)} keterangan="Pemasukan dikurangi pengeluaran" tambahan={`${persen(ringkas.saldo, ringkas.pemasukan)} dari total pemasukan`} ikon={ikon(Wallet)} warna="border-emerald-200/80 bg-emerald-50 text-emerald-600" nilaiKelas={ringkas.saldo < 0 ? 'text-rose-600' : 'text-emerald-700'} />
            <StatKartu label="Jumlah Transaksi" nilai={ringkas.jumlah} keterangan={periode} tambahan="Semua pemasukan & pengeluaran" ikon={ikon(ReceiptText)} />
        </section>
    );
}
