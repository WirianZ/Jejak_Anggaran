import { useState } from 'react';
import { BISA_ARSIP, BISA_TOLAK, TRANSISI } from '../shared/pengaduanstatus';
import { hariIni, sekarangLokal } from '../shared/pengaduanformat';

let urut = 0;
const idBaru = () => `n${Date.now()}-${urut++}`;

/* ------------------------------------------------------------------ *
 * Penyimpan state pengaduan di sisi layar.
 *
 * TODO(backend): setiap aksi di bawah harus memanggil endpoint (router.post/patch) dan baru
 * mengubah tampilan setelah server menjawab. Saran endpoint:
 *   POST /dashboard/pegawai/pengaduan/{kode}/tanggapan   { isi, status? }
 *   POST /dashboard/pegawai/pengaduan/{kode}/tolak       { alasan, hasil_pemeriksaan, catatan_warga }
 *   POST /dashboard/pegawai/pengaduan/{kode}/arsip
 *   POST /dashboard/pegawai/pengaduan/{kode}/pulihkan
 * Tidak ada aksi hapus: laporan warga tidak pernah dihapus, hanya diarsipkan.
 * Aturan yang sama harus diterapkan di server (jangan hanya mengandalkan tampilan).
 *
 * Setiap aksi mengembalikan { ok, pesan } agar tampilan bisa menampilkan notifikasi.
 * ------------------------------------------------------------------ */
export default function usePengaduan(awal, namaPegawai) {
    const [daftar, setDaftar] = useState(awal);

    const cari = (kode) => daftar.find((p) => p.kode === kode);
    const ubah = (kode, fn) => setDaftar((d) => d.map((p) => (p.kode === kode ? fn(p) : p)));
    const tolakAksi = (pesan) => ({ ok: false, pesan });

    // Tanggapan ke pelapor, sekaligus (opsional) memperbarui status. Isi tanggapan menjadi keterangan status.
    const kirimTanggapan = (kode, { isi, statusBaru }) => {
        const p = cari(kode);
        if (!p) return tolakAksi('Laporan tidak ditemukan.');
        if (p.diarsipkan) return tolakAksi('Laporan yang diarsipkan tidak dapat ditanggapi.');
        if (TRANSISI[p.status].length === 0) return tolakAksi('Laporan ini sudah final.');
        if (statusBaru && !TRANSISI[p.status].includes(statusBaru)) return tolakAksi('Perubahan status tidak diizinkan.');
        if (!isi.trim()) return tolakAksi('Tanggapan wajib diisi.');

        const waktu = sekarangLokal();
        ubah(kode, (x) => ({
            ...x,
            status: statusBaru || x.status,
            ditangani_oleh: x.ditangani_oleh ?? namaPegawai,
            komunikasi: [...x.komunikasi, { id: idBaru(), dari: 'pegawai', nama: namaPegawai, waktu, isi: isi.trim() }],
            riwayat: [
                ...x.riwayat,
                statusBaru
                    ? { id: idBaru(), waktu, jenis: 'status', oleh: namaPegawai, dari: x.status, ke: statusBaru, keterangan: isi.trim() }
                    : { id: idBaru(), waktu, jenis: 'tanggapan', oleh: namaPegawai, keterangan: isi.trim() },
            ],
        }));
        return { ok: true, pesan: statusBaru ? 'Tanggapan terkirim dan status diperbarui.' : 'Tanggapan terkirim.' };
    };

    const tolakLaporan = (kode, { alasan, hasil, catatan }) => {
        const p = cari(kode);
        if (!p) return tolakAksi('Laporan tidak ditemukan.');
        if (!BISA_TOLAK.includes(p.status)) return tolakAksi('Laporan hanya dapat ditolak setelah penyelidikan dimulai.');
        if (!alasan || !hasil.trim() || !catatan.trim()) return tolakAksi('Alasan, hasil pemeriksaan, dan catatan untuk warga wajib diisi.');

        const waktu = sekarangLokal();
        ubah(kode, (x) => ({
            ...x,
            status: 'ditolak',
            ditangani_oleh: x.ditangani_oleh ?? namaPegawai,
            penolakan: { alasan, hasil_pemeriksaan: hasil.trim(), catatan_warga: catatan.trim(), tanggal: hariIni(), pegawai: namaPegawai },
            komunikasi: [...x.komunikasi, { id: idBaru(), dari: 'pegawai', nama: namaPegawai, waktu, isi: catatan.trim() }],
            riwayat: [...x.riwayat, { id: idBaru(), waktu, jenis: 'tolak', oleh: namaPegawai, dari: x.status, ke: 'ditolak', keterangan: alasan }],
        }));
        return { ok: true, pesan: 'Laporan ditolak. Alasan dan hasil pemeriksaan tercatat di riwayat.' };
    };

    const arsipkan = (kode) => {
        const p = cari(kode);
        if (!p) return tolakAksi('Laporan tidak ditemukan.');
        if (!BISA_ARSIP.includes(p.status)) return tolakAksi('Hanya laporan berstatus Selesai atau Ditolak yang dapat diarsipkan.');
        if (p.diarsipkan) return tolakAksi('Laporan sudah diarsipkan.');

        ubah(kode, (x) => ({
            ...x,
            diarsipkan: true,
            riwayat: [...x.riwayat, { id: idBaru(), waktu: sekarangLokal(), jenis: 'arsip', oleh: namaPegawai, keterangan: 'Dipindahkan ke arsip pegawai; data laporan tetap tersimpan.' }],
        }));
        return { ok: true, pesan: 'Laporan diarsipkan. Data tetap tersimpan dan warga masih bisa melacaknya.' };
    };

    const pulihkan = (kode) => {
        const p = cari(kode);
        if (!p || !p.diarsipkan) return tolakAksi('Laporan tidak berada di arsip.');
        ubah(kode, (x) => ({
            ...x,
            diarsipkan: false,
            riwayat: [...x.riwayat, { id: idBaru(), waktu: sekarangLokal(), jenis: 'pulihkan', oleh: namaPegawai, keterangan: 'Dikembalikan ke daftar aktif.' }],
        }));
        return { ok: true, pesan: 'Laporan dikembalikan ke daftar aktif.' };
    };

    return { daftar, kirimTanggapan, tolakLaporan, arsipkan, pulihkan };
}
