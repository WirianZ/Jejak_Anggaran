import { useState } from 'react';
import { waktuSekarang } from '../../shared/bukukasformat';

// State daftar transaksi di layar (data contoh). Semua fungsi mengembalikan { ok, pesan, id? }.
// TODO(backend): ganti setiap fungsi dengan permintaan ke server, mis.
//   POST   /dashboard/pegawai/buku-kas/transaksi            (tambah)
//   PUT    /dashboard/pegawai/buku-kas/transaksi/{id}       (ubah, catat riwayat perubahan di server)
//   DELETE /dashboard/pegawai/buku-kas/transaksi/{id}       (sebaiknya soft delete + catatan audit)
export default function useKas(awal, namaPegawai) {
    const [daftar, setDaftar] = useState(awal);

    const idBaru = (tanggal) => {
        const th = tanggal.slice(0, 4);
        const maks = Math.max(0, ...daftar.filter((t) => t.id.startsWith(`TRX-${th}-`)).map((t) => Number(t.id.split('-')[2])));
        return `TRX-${th}-${String(maks + 1).padStart(4, '0')}`;
    };

    const tambah = (d) => {
        const id = idBaru(d.tanggal);
        setDaftar((l) => [...l, { ...d, id, riwayat: [{ id: `${id}-r1`, waktu: waktuSekarang(), oleh: namaPegawai, aksi: 'Transaksi dicatat.' }] }]);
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
        setDaftar((l) => l.map((t) => (t.id === id ? { ...t, ...d, riwayat: [...t.riwayat, { id: `${id}-r${t.riwayat.length + 1}`, waktu: waktuSekarang(), oleh: namaPegawai, aksi }] } : t)));
        return { ok: true, pesan: `Transaksi ${id} berhasil diperbarui.` };
    };

    const hapus = (id) => {
        if (!daftar.some((t) => t.id === id)) return { ok: false, pesan: 'Transaksi tidak ditemukan.' };
        setDaftar((l) => l.filter((t) => t.id !== id));
        return { ok: true, pesan: `Transaksi ${id} dihapus.` };
    };

    return { daftar, tambah, ubah, hapus };
}
