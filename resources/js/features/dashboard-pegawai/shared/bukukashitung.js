import { SEKTOR, SUMBER } from '../data/mockbukukas';
import { rasio } from './bukukasformat';

// Semua angka Buku Kas dihitung dari DAFTAR TRANSAKSI, sehingga tiga tab selalu konsisten.
//   Saldo Kas          = Total Pemasukan - Total Pengeluaran
//   Sisa Anggaran      = Alokasi - Dana Digunakan
//   Dana Belum Diterima = Target - Dana Diterima
const jumlahkan = (daftar) => daftar.reduce((a, t) => a + t.jumlah, 0);

export const transaksiTahun = (daftar, tahun) => daftar.filter((t) => t.tanggal.startsWith(String(tahun)));

export function ringkasKas(trx) {
    const masuk = trx.filter((t) => t.jenis === 'pemasukan');
    const keluar = trx.filter((t) => t.jenis === 'pengeluaran');
    const pemasukan = jumlahkan(masuk);
    const pengeluaran = jumlahkan(keluar);
    return { pemasukan, pengeluaran, saldo: pemasukan - pengeluaran, jumlah: trx.length, jumlahMasuk: masuk.length, jumlahKeluar: keluar.length };
}

// Dana digunakan sebuah sektor = jumlah semua PENGELUARAN yang bersektor tersebut.
export function ringkasSektor(trx, alokasi) {
    return SEKTOR.map((s) => {
        const total = alokasi?.[s.id] ?? 0;
        const digunakan = jumlahkan(trx.filter((t) => t.jenis === 'pengeluaran' && t.sektor === s.id));
        return { ...s, total, digunakan, sisa: total - digunakan, persen: rasio(digunakan, total), melebihi: digunakan > total };
    });
}

export function totalSektor(sektor) {
    const total = sektor.reduce((a, s) => a + s.total, 0);
    const digunakan = sektor.reduce((a, s) => a + s.digunakan, 0);
    return { total, digunakan, sisa: total - digunakan, persen: rasio(digunakan, total) };
}

// Dana diterima sebuah sumber = jumlah semua PEMASUKAN dari sumber tersebut.
export function ringkasSumber(trx, target) {
    const diterimaSemua = jumlahkan(trx.filter((t) => t.jenis === 'pemasukan'));
    return SUMBER.map((s) => {
        const rencana = target?.[s.id] ?? 0;
        const diterima = jumlahkan(trx.filter((t) => t.jenis === 'pemasukan' && t.sumber === s.id));
        return { ...s, rencana, diterima, belum: Math.max(rencana - diterima, 0), pencairan: rasio(diterima, rencana), kontribusi: rasio(diterima, diterimaSemua) };
    });
}

export function totalSumber(sumber) {
    const rencana = sumber.reduce((a, s) => a + s.rencana, 0);
    const diterima = sumber.reduce((a, s) => a + s.diterima, 0);
    return { rencana, diterima, belum: Math.max(rencana - diterima, 0), pencairan: rasio(diterima, rencana) };
}

// Pemasukan & pengeluaran per bulan untuk N bulan terakhir pada tahun terpilih
// (berakhir di bulan terakhir yang punya transaksi).
export function arusBulanan(trx, jumlahBulan, namaBulan) {
    if (trx.length === 0) return [];
    const akhir = Math.max(...trx.map((t) => Number(t.tanggal.slice(5, 7)))) - 1;
    const awal = Math.max(0, akhir - jumlahBulan + 1);
    const hasil = [];
    for (let b = awal; b <= akhir; b++) {
        const bulan = trx.filter((t) => Number(t.tanggal.slice(5, 7)) - 1 === b);
        hasil.push({ label: namaBulan[b], masuk: jumlahkan(bulan.filter((t) => t.jenis === 'pemasukan')), keluar: jumlahkan(bulan.filter((t) => t.jenis === 'pengeluaran')) });
    }
    return hasil;
}

export const cariSektor = (id) => SEKTOR.find((s) => s.id === id);
export const cariSumber = (id) => SUMBER.find((s) => s.id === id);