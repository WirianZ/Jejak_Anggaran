import { useSyncExternalStore } from 'react';
import { PROYEK_CONTOH } from './proyekdata';
import { STATUS_AUDIT, STATUS_PROYEK, TRANSISI_AUDIT } from './proyekstatus';
import { gambarContoh, hariIni, idBaru, rupiah, sekarangLokal, tanggalIndo } from './proyekformat';
import { usePage } from '@inertiajs/react';

/* ------------------------------------------------------------------ *
 * Penyimpan data Proyek Fisik & Audit di sisi layar.
 *
 * Datanya hidup di modul ini (bukan di state satu halaman), jadi proyek yang ditambah, diubah, atau
 * dihapus di halaman Tambah/Ubah tetap terlihat di Daftar dan Detail selama pegawai tidak memuat ulang
 * browser. Setelah dimuat ulang, data kembali ke data contoh.
 *
 * TODO(backend): setiap aksi di bawah harus memanggil endpoint (router.post/patch/delete) dan baru
 * mengubah tampilan setelah server menjawab. Saran endpoint:
 *   POST   /dashboard/pegawai/proyek-audit                          tambah proyek
 *   PUT    /dashboard/pegawai/proyek-audit/{id}                     ubah proyek
 *   DELETE /dashboard/pegawai/proyek-audit/{id}                     hapus proyek
 *   PATCH  /dashboard/pegawai/proyek-audit/{id}/status              ubah status proyek
 *   POST   /dashboard/pegawai/proyek-audit/{id}/dokumentasi         unggah foto
 *   DELETE /dashboard/pegawai/proyek-audit/{id}/dokumentasi/{foto}  hapus foto
 *   POST   /dashboard/pegawai/proyek-audit/{id}/audit/{audit}/tanggapan   { isi, status? }
 * Aturan status audit (TRANSISI_AUDIT) juga harus dijaga di server.
 *
 * Setiap aksi mengembalikan { ok, pesan, ... } agar tampilan bisa menampilkan notifikasi.
 * ------------------------------------------------------------------ */

let data = PROYEK_CONTOH;
let kunciServerTerakhir = null;
const pendengar = new Set();
const simpan = (berikut) => {
    data = berikut;
    pendengar.forEach((f) => f());
};
const langganan = (f) => {
    pendengar.add(f);
    return () => pendengar.delete(f);
};

// Semua proyek, dan memicu render ulang bila data berubah.
// Disinkronkan dari props.daftarProyek bila data server berubah, tanpa menimpa aksi lokal di antara navigasi.
export const useProyek = () => {
    const server = usePage().props.daftarProyek;
    const kunci = server ? JSON.stringify(server) : null;
    if (server && kunci !== kunciServerTerakhir) {
        data = server.map((p) => ({ ...p, foto: p.foto || gambarContoh(p.nama) }));
        kunciServerTerakhir = kunci;
    }
    return useSyncExternalStore(langganan, () => data, () => data);
};
export const useProyekById = (id) => useProyek().find((p) => p.id === id) ?? null;

const gagal = (pesan) => ({ ok: false, pesan });
const ubah = (id, fn) => simpan(data.map((p) => (p.id === id ? fn(p) : p)));
const jejak = (oleh, aksi, detail) => ({ id: idBaru('h'), waktu: sekarangLokal(), oleh, aksi, detail });

const KOLOM_TEKS = [['nama', 'Nama'], ['kategori', 'Kategori'], ['lokasi', 'Lokasi'], ['dusun', 'Dusun'], ['sumberDana', 'Sumber dana'], ['tahun', 'Tahun anggaran']];
const sebutBeda = (lama, baru) => {
    const beda = KOLOM_TEKS.filter(([k]) => lama[k] !== baru[k]).map(([k, l]) => `${l}: ${lama[k]} → ${baru[k]}`);
    if (lama.deskripsi !== baru.deskripsi) beda.push('Deskripsi diperbarui');
    if (lama.anggaran !== baru.anggaran) beda.push(`Total anggaran: ${rupiah(lama.anggaran)} → ${rupiah(baru.anggaran)}`);
    if (lama.terpakai !== baru.terpakai) beda.push(`Dana digunakan: ${rupiah(lama.terpakai)} → ${rupiah(baru.terpakai)}`);
    if (lama.mulai !== baru.mulai) beda.push(`Tanggal mulai: ${tanggalIndo(lama.mulai)} → ${tanggalIndo(baru.mulai)}`);
    if (lama.target !== baru.target) beda.push(`Target selesai: ${tanggalIndo(lama.target)} → ${tanggalIndo(baru.target)}`);
    if (lama.status !== baru.status) beda.push(`Status: ${STATUS_PROYEK[lama.status].label} → ${STATUS_PROYEK[baru.status].label}`);
    if (lama.progres !== baru.progres) beda.push(`Progres: ${lama.progres}% → ${baru.progres}%`);
    return beda;
};

const fotoBaru = (daftar, tanggal = hariIni(), cadangan = 'Dokumentasi proyek') =>
    daftar.map((f) => ({ id: idBaru('f'), nama: f.nama, url: f.url, keterangan: (f.keterangan ?? '').trim() || cadangan, tanggal }));

// isi = nilai form yang sudah dinormalisasi: angka sudah berupa number; foto, galeri (baru), dokumen (lengkap).
export const tambahProyek = (isi, oleh) => {
    const id = idBaru('p-');
    const dokumentasi = fotoBaru(isi.galeri ?? [], hariIni(), 'Dokumentasi awal');
    const proyek = {
        id, nama: isi.nama.trim(), kategori: isi.kategori, deskripsi: isi.deskripsi.trim(), lokasi: isi.lokasi.trim(), dusun: isi.dusun,
        anggaran: isi.anggaran, sumberDana: isi.sumberDana, tahun: isi.tahun, terpakai: isi.terpakai,
        mulai: isi.mulai, target: isi.target, status: isi.status, progres: isi.progres,
        foto: isi.foto || gambarContoh(isi.nama.trim()),
        dokumentasi, dokumen: isi.dokumen ?? [], rincian: [], audit: [],
        riwayat: [jejak(oleh, 'Proyek dibuat', `Proyek ditambahkan dengan status ${STATUS_PROYEK[isi.status].label}.`)],
    };
    simpan([proyek, ...data]);
    return { ok: true, pesan: 'Proyek berhasil ditambahkan.', id };
};

export const ubahProyek = (id, isi, oleh) => {
    const lama = data.find((p) => p.id === id);
    if (!lama) return gagal('Proyek tidak ditemukan.');
    const baru = {
        ...lama, nama: isi.nama.trim(), kategori: isi.kategori, deskripsi: isi.deskripsi.trim(), lokasi: isi.lokasi.trim(), dusun: isi.dusun,
        anggaran: isi.anggaran, sumberDana: isi.sumberDana, tahun: isi.tahun, terpakai: isi.terpakai,
        mulai: isi.mulai, target: isi.target, status: isi.status, progres: isi.progres,
        foto: isi.foto || lama.foto, dokumen: isi.dokumen ?? lama.dokumen,
    };
    const tambahan = fotoBaru(isi.galeri ?? []);
    const catatan = sebutBeda(lama, baru);
    if (fotoBeda(lama, baru)) catatan.push('Foto utama diganti');
    if ((isi.dokumen ?? lama.dokumen).length !== lama.dokumen.length) catatan.push('Dokumen pendukung diperbarui');
    if (tambahan.length) catatan.push(`${tambahan.length} foto dokumentasi ditambahkan`);
    if (catatan.length === 0) return gagal('Tidak ada perubahan untuk disimpan.');

    ubah(id, () => ({ ...baru, dokumentasi: [...tambahan, ...lama.dokumentasi], riwayat: [...lama.riwayat, jejak(oleh, 'Proyek diperbarui', `${catatan.join('. ')}.`)] }));
    return { ok: true, pesan: 'Perubahan proyek disimpan.', id };
};
const fotoBeda = (a, b) => a.foto !== b.foto;

export const hapusProyek = (id) => {
    if (!data.some((p) => p.id === id)) return gagal('Proyek tidak ditemukan.');
    simpan(data.filter((p) => p.id !== id));
    return { ok: true, pesan: 'Proyek dihapus.' };
};

// Mengubah status mengikuti aturan: Selesai memaksa progres 100%, Belum Dimulai memaksa 0%.
export const ubahStatusProyek = (id, status, oleh) => {
    const p = data.find((x) => x.id === id);
    if (!p) return gagal('Proyek tidak ditemukan.');
    if (!STATUS_PROYEK[status]) return gagal('Status tidak dikenal.');
    if (p.status === status) return gagal('Status proyek sudah sama.');
    const progres = status === 'selesai' ? 100 : status === 'belum_dimulai' ? 0 : p.progres;
    const detail = `Status: ${STATUS_PROYEK[p.status].label} → ${STATUS_PROYEK[status].label}.${progres !== p.progres ? ` Progres: ${p.progres}% → ${progres}%.` : ''}`;
    ubah(id, (x) => ({ ...x, status, progres, riwayat: [...x.riwayat, jejak(oleh, 'Status diubah', detail)] }));
    return { ok: true, pesan: `Status proyek diubah menjadi ${STATUS_PROYEK[status].label}.` };
};

export const tambahDokumentasi = (id, daftar, tanggal, oleh) => {
    if (!data.some((p) => p.id === id)) return gagal('Proyek tidak ditemukan.');
    if (daftar.length === 0) return gagal('Pilih minimal satu foto.');
    const baru = fotoBaru(daftar, tanggal || hariIni());
    ubah(id, (x) => ({ ...x, dokumentasi: [...baru, ...x.dokumentasi], riwayat: [...x.riwayat, jejak(oleh, 'Dokumentasi ditambahkan', `${baru.length} foto ditambahkan.`)] }));
    return { ok: true, pesan: `${baru.length} foto dokumentasi ditambahkan.` };
};

export const hapusDokumentasi = (id, fotoId, oleh) => {
    const p = data.find((x) => x.id === id);
    const f = p?.dokumentasi.find((d) => d.id === fotoId);
    if (!f) return gagal('Foto tidak ditemukan.');
    ubah(id, (x) => ({ ...x, dokumentasi: x.dokumentasi.filter((d) => d.id !== fotoId), riwayat: [...x.riwayat, jejak(oleh, 'Dokumentasi dihapus', `Foto "${f.keterangan}" dihapus.`)] }));
    return { ok: true, pesan: 'Foto dokumentasi dihapus.' };
};

// Tanggapan pegawai untuk laporan audit; status boleh diperbarui sekaligus (hanya sesuai TRANSISI_AUDIT).
export const tanggapiAudit = (id, auditId, { isi, statusBaru }, oleh) => {
    const p = data.find((x) => x.id === id);
    const a = p?.audit.find((x) => x.id === auditId);
    if (!a) return gagal('Laporan audit tidak ditemukan.');
    if (TRANSISI_AUDIT[a.status].length === 0) return gagal('Laporan ini sudah final dan tidak dapat ditanggapi lagi.');
    if (statusBaru && !TRANSISI_AUDIT[a.status].includes(statusBaru)) return gagal('Perubahan status tidak diizinkan.');
    if (!isi || isi.trim().length < 10) return gagal('Tanggapan minimal 10 karakter.');

    const waktu = sekarangLokal();
    const catatan = [{ id: idBaru('t'), waktu, oleh, isi: isi.trim(), jenis: 'tanggapan' }];
    if (statusBaru) catatan.push({ id: idBaru('t'), waktu, oleh, isi: `Status diubah dari ${STATUS_AUDIT[a.status].label} menjadi ${STATUS_AUDIT[statusBaru].label}.`, jenis: 'status' });

    ubah(id, (x) => ({
        ...x,
        audit: x.audit.map((r) => (r.id === auditId ? { ...r, status: statusBaru || r.status, tanggapan: [...r.tanggapan, ...catatan] } : r)),
        riwayat: [...x.riwayat, jejak(oleh, statusBaru ? 'Status audit diubah' : 'Tanggapan audit', statusBaru ? `Laporan "${a.judul}": ${STATUS_AUDIT[a.status].label} → ${STATUS_AUDIT[statusBaru].label}.` : `Menanggapi laporan "${a.judul}".`)],
    }));
    return { ok: true, pesan: statusBaru ? 'Tanggapan terkirim dan status laporan diperbarui.' : 'Tanggapan terkirim.' };
};

// Pesan notifikasi yang menunggu halaman tujuan (mis. setelah simpan lalu pindah ke detail).
// Cara kerja ringan pengganti flash message Laravel selama belum ada backend.
let pesanTunggu = null;
export const titipPesan = (pesan, jenis = 'sukses') => {
    pesanTunggu = { pesan, jenis };
};
export const ambilPesan = () => {
    const p = pesanTunggu;
    pesanTunggu = null;
    return p;
};
