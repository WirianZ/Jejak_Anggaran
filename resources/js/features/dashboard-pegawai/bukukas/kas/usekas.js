import { useEffect, useState } from 'react';
import { router } from '@inertiajs/react';
import { waktuSekarang } from '../../shared/bukukasformat';

const URL = '/dashboard/pegawai/buku-kas/transaksi';
const opsiDasar = { preserveState: true, preserveScroll: true };

function keFormData(d, riwayat, method = null) {
    const fd = new FormData();
    fd.append('tanggal', d.tanggal);
    fd.append('jenis', d.jenis);
    fd.append('nama', d.nama);
    fd.append('keterangan', d.keterangan ?? '');
    fd.append('kategori', d.kategori);
    if (d.jenis === 'pengeluaran' && d.sektor) fd.append('sektor', d.sektor);
    fd.append('sumber', d.sumber);
    fd.append('jumlah', String(d.jumlah));
    fd.append('ket_lampiran', d.ket_lampiran ?? '');
    if (d.lampiranFile) fd.append('lampiran_file', d.lampiranFile);
    if (d.hapusLampiran) fd.append('hapus_lampiran', '1');
    if (Array.isArray(riwayat)) {
        riwayat.forEach((r, i) => {
            ['id', 'waktu', 'oleh', 'aksi'].forEach((k) => {
                if (r?.[k] != null) fd.append(`riwayat[${i}][${k}]`, String(r[k]));
            });
        });
    }
    if (method) fd.append('_method', method);
    return fd;
}

// Daftar transaksi Buku Kas: ID dibuat atomik di server, berkas lampiran diunggah via FormData.
export default function useKas(awal, namaPegawai, onGalat, onSukses) {
    const [daftar, setDaftar] = useState(awal);

    useEffect(() => {
        setDaftar(awal);
    }, [awal]);

    const tambah = (d, onSelesai) => {
        const riwayat = [{ id: 'r1', waktu: waktuSekarang(), oleh: namaPegawai, aksi: 'Transaksi dicatat.' }];
        router.post(URL, keFormData(d, riwayat), {
            ...opsiDasar,
            forceFormData: true,
            onSuccess: (page) => {
                const flash = page.props?.flash;
                if (flash?.galat) {
                    onGalat?.(flash.galat);
                    onSelesai?.(false);
                    return;
                }
                onSukses?.(flash?.sukses || 'Transaksi berhasil ditambahkan.');
                onSelesai?.(true);
            },
            onError: (errs) => {
                onGalat?.(Object.values(errs)[0] ?? 'Gagal menyimpan transaksi.');
                onSelesai?.(false);
            },
        });
    };

    const ubah = (id, d, onSelesai) => {
        const lama = daftar.find((t) => t.id === id);
        if (!lama) {
            onGalat?.('Transaksi tidak ditemukan.');
            onSelesai?.(false);
            return;
        }
        const bidang = [];
        if (lama.jumlah !== d.jumlah) bidang.push('nominal');
        if (lama.tanggal !== d.tanggal) bidang.push('tanggal');
        if (lama.nama !== d.nama || lama.keterangan !== d.keterangan) bidang.push('keterangan');
        if (lama.kategori !== d.kategori || lama.sektor !== d.sektor || lama.sumber !== d.sumber || lama.jenis !== d.jenis) bidang.push('klasifikasi');
        if (d.lampiranFile || d.hapusLampiran) bidang.push('lampiran');
        const aksi = bidang.length ? `Diubah: ${bidang.join(', ')}.` : 'Disimpan tanpa perubahan data.';
        const riwayatLama = Array.isArray(lama.riwayat) ? lama.riwayat : [];
        const riwayat = [...riwayatLama, { id: `${id}-r${riwayatLama.length + 1}`, waktu: waktuSekarang(), oleh: namaPegawai, aksi }];

        router.post(`${URL}/${encodeURIComponent(id)}`, keFormData(d, riwayat, 'put'), {
            ...opsiDasar,
            forceFormData: true,
            onSuccess: (page) => {
                const flash = page.props?.flash;
                if (flash?.galat) {
                    onGalat?.(flash.galat);
                    onSelesai?.(false);
                    return;
                }
                onSukses?.(flash?.sukses || `Transaksi ${id} berhasil diperbarui.`);
                onSelesai?.(true);
            },
            onError: (errs) => {
                onGalat?.(Object.values(errs)[0] ?? `Gagal memperbarui transaksi ${id}.`);
                onSelesai?.(false);
            },
        });
    };

    const hapus = (id, onSelesai) => {
        if (!daftar.some((t) => t.id === id)) {
            onGalat?.('Transaksi tidak ditemukan.');
            onSelesai?.(false);
            return;
        }
        router.delete(`${URL}/${encodeURIComponent(id)}`, {
            ...opsiDasar,
            onSuccess: (page) => {
                const flash = page.props?.flash;
                if (flash?.galat) {
                    onGalat?.(flash.galat);
                    onSelesai?.(false);
                    return;
                }
                onSukses?.(flash?.sukses || `Transaksi ${id} dihapus.`);
                onSelesai?.(true);
            },
            onError: (errs) => {
                onGalat?.(Object.values(errs)[0] ?? `Gagal menghapus transaksi ${id}.`);
                onSelesai?.(false);
            },
        });
    };

    return { daftar, tambah, ubah, hapus };
}
