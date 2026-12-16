import { useState } from 'react';
import { router } from '@inertiajs/react';
import { BISA_ARSIP, BISA_TOLAK, TRANSISI } from '../shared/pengaduanstatus';
import { hariIni, sekarangLokal } from '../shared/pengaduanformat';

const URL_BASE = '/dashboard/pegawai/pengaduan';
let urut = 0;
const idBaru = () => `n${Date.now()}-${urut++}`;
const galatPertama = (errors) => Object.values(errors ?? {})[0] || 'Aksi gagal diproses server.';

/* ------------------------------------------------------------------ *
 * Pengelola aksi pengaduan pegawai.
 * - Mode server (`server: true`): mengirim request POST ke Laravel via Inertia
 *   dan membaca daftar terbaru langsung dari props `awal`.
 * - Mode contoh (`server: false`): memakai state lokal (fallback bila server
 *   tidak mengirim data).
 * ------------------------------------------------------------------ */
export default function usePengaduan(awal, namaPegawai, { server = false } = {}) {
    const [daftarLokal, setDaftarLokal] = useState(awal);
    const [memproses, setMemproses] = useState(false);

    const daftar = server ? awal : daftarLokal;
    const cari = (kode) => daftar.find((p) => p.kode === kode);
    const ubah = (kode, fn) => setDaftarLokal((d) => d.map((p) => (p.kode === kode ? fn(p) : p)));
    const tolakAksi = (pesan) => ({ ok: false, pesan });

    const kirimKeServer = (url, payload, pesanCadangan, onSelesai) => {
        setMemproses(true);
        router.post(url, payload, {
            preserveScroll: true,
            preserveState: true,
            onSuccess: (page) => {
                const flash = page.props?.flash;
                if (flash?.galat) {
                    onSelesai?.({ ok: false, pesan: flash.galat });
                    return;
                }
                onSelesai?.({ ok: true, pesan: flash?.sukses || pesanCadangan });
            },
            onError: (errors) => {
                onSelesai?.({ ok: false, pesan: galatPertama(errors) });
            },
            onFinish: () => setMemproses(false),
        });
    };

    const kirimTanggapan = (kode, { isi, statusBaru }, onSelesai) => {
        if (server) {
            return kirimKeServer(
                `${URL_BASE}/${encodeURIComponent(kode)}/tanggapan`,
                { isi: isi.trim(), status_baru: statusBaru || null },
                statusBaru ? 'Tanggapan terkirim dan status diperbarui.' : 'Tanggapan terkirim.',
                onSelesai,
            );
        }

        const p = cari(kode);
        let hasil;
        if (!p) hasil = tolakAksi('Laporan tidak ditemukan.');
        else if (p.diarsipkan) hasil = tolakAksi('Laporan yang diarsipkan tidak dapat ditanggapi.');
        else if (TRANSISI[p.status].length === 0) hasil = tolakAksi('Laporan ini sudah final.');
        else if (statusBaru && !TRANSISI[p.status].includes(statusBaru)) hasil = tolakAksi('Perubahan status tidak diizinkan.');
        else if (!isi.trim()) hasil = tolakAksi('Tanggapan wajib diisi.');
        else {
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
            hasil = { ok: true, pesan: statusBaru ? 'Tanggapan terkirim dan status diperbarui.' : 'Tanggapan terkirim.' };
        }
        onSelesai?.(hasil);
        return hasil;
    };

    const tolakLaporan = (kode, { alasan, hasil, catatan }, onSelesai) => {
        if (server) {
            return kirimKeServer(
                `${URL_BASE}/${encodeURIComponent(kode)}/tolak`,
                { alasan, hasil_pemeriksaan: hasil.trim(), catatan_warga: catatan.trim() },
                'Laporan ditolak. Alasan dan hasil pemeriksaan tercatat di riwayat.',
                onSelesai,
            );
        }

        const p = cari(kode);
        let res;
        if (!p) res = tolakAksi('Laporan tidak ditemukan.');
        else if (!BISA_TOLAK.includes(p.status)) res = tolakAksi('Laporan hanya dapat ditolak setelah penyelidikan dimulai.');
        else if (!alasan || !hasil.trim() || !catatan.trim()) res = tolakAksi('Alasan, hasil pemeriksaan, dan catatan untuk warga wajib diisi.');
        else {
            const waktu = sekarangLokal();
            ubah(kode, (x) => ({
                ...x,
                status: 'ditolak',
                ditangani_oleh: x.ditangani_oleh ?? namaPegawai,
                penolakan: { alasan, hasil_pemeriksaan: hasil.trim(), catatan_warga: catatan.trim(), tanggal: hariIni(), pegawai: namaPegawai },
                komunikasi: [...x.komunikasi, { id: idBaru(), dari: 'pegawai', nama: namaPegawai, waktu, isi: catatan.trim() }],
                riwayat: [...x.riwayat, { id: idBaru(), waktu, jenis: 'tolak', oleh: namaPegawai, dari: x.status, ke: 'ditolak', keterangan: alasan }],
            }));
            res = { ok: true, pesan: 'Laporan ditolak. Alasan dan hasil pemeriksaan tercatat di riwayat.' };
        }
        onSelesai?.(res);
        return res;
    };

    const arsipkan = (kode, onSelesai) => {
        if (server) {
            return kirimKeServer(
                `${URL_BASE}/${encodeURIComponent(kode)}/arsip`,
                {},
                'Laporan diarsipkan. Data tetap tersimpan dan warga masih bisa melacaknya.',
                onSelesai,
            );
        }

        const p = cari(kode);
        let res;
        if (!p) res = tolakAksi('Laporan tidak ditemukan.');
        else if (!BISA_ARSIP.includes(p.status)) res = tolakAksi('Hanya laporan berstatus Selesai atau Ditolak yang dapat diarsipkan.');
        else if (p.diarsipkan) res = tolakAksi('Laporan sudah diarsipkan.');
        else {
            ubah(kode, (x) => ({
                ...x,
                diarsipkan: true,
                riwayat: [...x.riwayat, { id: idBaru(), waktu: sekarangLokal(), jenis: 'arsip', oleh: namaPegawai, keterangan: 'Dipindahkan ke arsip pegawai; data laporan tetap tersimpan.' }],
            }));
            res = { ok: true, pesan: 'Laporan diarsipkan. Data tetap tersimpan dan warga masih bisa melacaknya.' };
        }
        onSelesai?.(res);
        return res;
    };

    const pulihkan = (kode, onSelesai) => {
        if (server) {
            return kirimKeServer(
                `${URL_BASE}/${encodeURIComponent(kode)}/pulihkan`,
                {},
                'Laporan dikembalikan ke daftar aktif.',
                onSelesai,
            );
        }

        const p = cari(kode);
        let res;
        if (!p || !p.diarsipkan) res = tolakAksi('Laporan tidak berada di arsip.');
        else {
            ubah(kode, (x) => ({
                ...x,
                diarsipkan: false,
                riwayat: [...x.riwayat, { id: idBaru(), waktu: sekarangLokal(), jenis: 'pulihkan', oleh: namaPegawai, keterangan: 'Dikembalikan ke daftar aktif.' }],
            }));
            res = { ok: true, pesan: 'Laporan dikembalikan ke daftar aktif.' };
        }
        onSelesai?.(res);
        return res;
    };

    return { daftar, memproses, kirimTanggapan, tolakLaporan, arsipkan, pulihkan };
}
