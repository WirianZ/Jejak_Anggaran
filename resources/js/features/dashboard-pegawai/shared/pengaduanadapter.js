import { KATEGORI_PENGADUAN, STATUS_PENGADUAN } from './pengaduanstatus';

// Mengubah data dari server menjadi bentuk yang dipakai halaman (lihat data/mockpengaduan.js).
// Menerima array biasa ATAU paginator Laravel ({ data: [...] }), dan baris tabel `pengaduan` apa adanya
// (judul, isi, kategori, status, user). Kolom yang belum ada di database diberi nilai kosong yang aman,
// jadi halaman tetap tampil walau backend belum lengkap.
// Baris yang sudah berbentuk lengkap (punya `kode` dan `subjek`) dibiarkan.
const dua = (n) => String(n).padStart(2, '0');
const tgl = (iso) => (iso ? String(iso).slice(0, 10) : '');
const jam = (iso) => {
    if (!iso) return '';
    const d = new Date(iso);
    return Number.isNaN(d.getTime()) ? '' : `${d.getFullYear()}-${dua(d.getMonth() + 1)}-${dua(d.getDate())}T${dua(d.getHours())}:${dua(d.getMinutes())}`;
};

function satu(p) {
    if (p.kode && p.subjek) return p;

    const id = p.id ?? p.id_pengaduan ?? 0;
    const tahun = (tgl(p.created_at) || String(new Date().getFullYear())).slice(0, 4);
    const nama = p.user?.nama_lengkap ?? 'Warga';
    const status = STATUS_PENGADUAN[p.status] ? p.status : 'baru';

    return {
        kode: `ADU-${tahun}-${String(id).padStart(4, '0')}`,
        subjek: p.judul ?? '(tanpa judul)',
        deskripsi: p.isi ?? '',
        kategori: KATEGORI_PENGADUAN.includes(p.kategori) ? p.kategori : 'Lainnya',
        tanggal: tgl(p.created_at),
        status,
        diarsipkan: Boolean(p.diarsipkan),
        ditangani_oleh: null,
        pelapor: { nama: p.anonim ? 'Pelapor anonim' : nama, nik: '', hp: '', anonim: Boolean(p.anonim) },
        lampiran: [],
        komunikasi: p.tanggapan
            ? [{ id: `t${id}`, dari: 'pegawai', nama: 'Pegawai', waktu: jam(p.updated_at), isi: p.tanggapan }]
            : [],
        riwayat: [{ id: `d${id}`, waktu: jam(p.created_at), jenis: 'dibuat', oleh: nama, keterangan: 'Laporan diterima sistem.' }],
        penolakan: null,
    };
}

export function normalisasiPengaduan(data) {
    const daftar = Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : null;
    return daftar ? daftar.map(satu) : null;
}