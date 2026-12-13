import { useState } from 'react';
import { router } from '@inertiajs/react';
import { waktuSekarang } from '../../shared/bukukasformat';

const URL = '/dashboard/pegawai/buku-kas/transaksi';
const opsi = { preserveState: true, preserveScroll: true };
// Alamat pratinjau (blob) hanya berlaku di browser, jadi tidak ikut disimpan.
const bersih = (t) => ({ ...t, lampiran: (t.lampiran ?? []).map(({ url, ...l }) => l) });

// Daftar transaksi: tampil langsung di layar, lalu disimpan ke database.
export default function useKas(awal, namaPegawai) {
    const [daftar, setDaftar] = useState(awal);

    const idBaru = (tanggal) => {
        const th = tanggal.slice(0, 4);
        const maks = Math.max(0, ...daftar.filter((t) => t.id.startsWith(`TRX-${th}-`)).map((t) => Number(t.id.split('-')[2])));
        return `TRX-${th}-${String(maks + 1).padStart(4, '0')}`;
    };

    const tambah = (d) => {
        const id = idBaru(d.tanggal);
        const baru = { ...d, id, riwayat: [{ id: `${id}-r1`, waktu: waktuSekarang(), oleh: namaPegawai, aksi: 'Transaksi dicatat.' }] };
        setDaftar((l) => [...l, baru]);
        router.post(URL, bersih(baru), opsi);
        return { ok: true, pesan: `Transaksi ${id} berhasil ditambahkan.`, id };
    };

    const ubah = (id, d) => {
        const lama = daftar.find((t) => t.id === id);
        if (!lama) return { ok: false, pesan: 'Transaksi tidak ditemukan.' };
        const bidang = [];
        if (lama.jumlah !== d.jumlah) bidang.push('nominal');
        if (lama.tanggal !== d.tanggal) bidang.push('tanggal');
        if (lama.nama !== d.nama || lama.keterangan !== d.keterangan) bidang.push('keterangan');
        if (lama.kategori !== d.kategori || lama.sektor !== d.sektor || lama.sumber !== d.sumber || lama.jenis !== d.jenis) bidang.push('klasifikasi');
        if (lama.lampiran.length !== d.lampiran.length || lama.lampiran[0]?.nama !== d.lampiran[0]?.nama) bidang.push('lampiran');
        const aksi = bidang.length ? `Diubah: ${bidang.join(', ')}.` : 'Disimpan tanpa perubahan data.';
        const baru = { ...lama, ...d, riwayat: [...lama.riwayat, { id: `${id}-r${lama.riwayat.length + 1}`, waktu: waktuSekarang(), oleh: namaPegawai, aksi }] };
        setDaftar((l) => l.map((t) => (t.id === id ? baru : t)));
        router.put(`${URL}/${id}`, bersih(baru), opsi);
        return { ok: true, pesan: `Transaksi ${id} berhasil diperbarui.` };
    };

    const hapus = (id) => {
        if (!daftar.some((t) => t.id === id)) return { ok: false, pesan: 'Transaksi tidak ditemukan.' };
        setDaftar((l) => l.filter((t) => t.id !== id));
        router.delete(`${URL}/${id}`, opsi);
        return { ok: true, pesan: `Transaksi ${id} dihapus.` };
    };

    return { daftar, tambah, ubah, hapus };
}