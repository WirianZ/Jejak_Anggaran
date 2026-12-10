/* ------------------------------------------------------------------ *
 * DATA CONTOH Buku Kas. BUKAN data asli. Hapus/ganti setelah backend siap.
 *
 * Satu sumber kebenaran: DAFTAR TRANSAKSI. Semua angka lain (saldo, dana digunakan,
 * dana diterima, persentase, grafik) DIHITUNG dari transaksi (lihat shared/bukukashitung.js),
 * jadi menambah/mengubah/menghapus transaksi langsung konsisten di ketiga tab.
 *
 * props yang diharapkan dari server nanti:
 *   props.transaksi: [{ id, tanggal:'YYYY-MM-DD', jenis:'pemasukan'|'pengeluaran', nama, keterangan,
 *                       kategori, sektor: id sektor|null, sumber: id sumber, jumlah: angka rupiah,
 *                       lampiran:[{id,nama,tipe:'foto'|'dokumen',ukuran,url?}], ket_lampiran,
 *                       riwayat:[{id,waktu,oleh,aksi}] }]
 *   props.anggaran:  { '2026': { alokasi:{infrastruktur:n,...}, target:{dana_desa:n,...} } }
 * ------------------------------------------------------------------ */

export const TAHUN_ANGGARAN = [2026, 2025];

export const SEKTOR = [
    { id: 'infrastruktur', nama: 'Infrastruktur', warna: '#2563EB', deskripsi: 'Jalan, jembatan, drainase, talud, dan penerangan desa.' },
    { id: 'ekonomi', nama: 'Ekonomi Warga', warna: '#0D9488', deskripsi: 'Penguatan BUMDes, UMKM, pertanian, dan pasar desa.' },
    { id: 'administrasi', nama: 'Administrasi', warna: '#D97706', deskripsi: 'Honor perangkat, perkantoran, dan operasional pemerintahan desa.' },
    { id: 'kesehatan', nama: 'Kesehatan & Sosial', warna: '#7C3AED', deskripsi: 'Posyandu, fasilitas kesehatan, dan bantuan sosial warga.' },
];

export const SUMBER = [
    { id: 'dana_desa', nama: 'Dana Desa', warna: '#2563EB', deskripsi: 'Transfer dari APBN untuk pembangunan dan pemberdayaan desa.' },
    { id: 'add', nama: 'Alokasi Dana Desa', warna: '#0D9488', deskripsi: 'Bagian dana perimbangan kabupaten/kota yang diterima desa.' },
    { id: 'bagi_hasil', nama: 'Bagi Hasil Pajak dan Retribusi', warna: '#D97706', deskripsi: 'Bagian pajak dan retribusi daerah untuk desa.' },
    { id: 'pad', nama: 'Pendapatan Asli Desa', warna: '#7C3AED', deskripsi: 'Hasil aset desa, sewa tanah kas, wisata, dan usaha desa.' },
    { id: 'bantuan', nama: 'Bantuan Keuangan', warna: '#DB2777', deskripsi: 'Bantuan keuangan dari pemerintah provinsi atau kabupaten.' },
    { id: 'lain', nama: 'Pendapatan Lain yang Sah', warna: '#64748B', deskripsi: 'Hibah, sumbangan pihak ketiga, dan penerimaan sah lainnya.' },
];

export const KATEGORI_MASUK = ['Dana Transfer', 'Pendapatan Asli Desa', 'Bantuan Keuangan', 'Lainnya'];
export const KATEGORI_KELUAR = ['Belanja Modal', 'Belanja Barang & Jasa', 'Belanja Pegawai', 'Bantuan Sosial', 'Lainnya'];
export const KATEGORI_KAS = [...new Set([...KATEGORI_MASUK, ...KATEGORI_KELUAR])];

export const ANGGARAN = {
    2026: {
        alokasi: { infrastruktur: 500e6, ekonomi: 200e6, administrasi: 150e6, kesehatan: 250e6 },
        target: { dana_desa: 720e6, add: 300e6, bagi_hasil: 60e6, pad: 50e6, bantuan: 200e6, lain: 20e6 },
    },
    2025: {
        alokasi: { infrastruktur: 450e6, ekonomi: 180e6, administrasi: 140e6, kesehatan: 230e6 },
        target: { dana_desa: 500e6, add: 250e6, bagi_hasil: 50e6, pad: 40e6, bantuan: 100e6, lain: 10e6 },
    },
};

export const KEGIATAN_SEKTOR = {
    infrastruktur: [
        { nama: 'Pengaspalan Jalan Dusun Karanganyar', status: 'Selesai', periode: 'Jan 2026' },
        { nama: 'Pembangunan Talud Sungai RT 04', status: 'Selesai', periode: 'Mar 2026' },
        { nama: 'Pembangunan Jembatan Penghubung', status: 'Berjalan', periode: 'Jul–Des 2026' },
        { nama: 'Pemasangan Lampu Penerangan Jalan', status: 'Berjalan', periode: 'Okt–Des 2026' },
    ],
    ekonomi: [
        { nama: 'Penyertaan Modal BUMDes', status: 'Selesai', periode: 'Feb 2026' },
        { nama: 'Pelatihan UMKM Warga', status: 'Selesai', periode: 'Apr 2026' },
        { nama: 'Revitalisasi Pasar Desa', status: 'Berjalan', periode: 'Sep–Des 2026' },
    ],
    administrasi: [
        { nama: 'Honor Perangkat Desa', status: 'Berjalan', periode: 'Sepanjang 2026' },
        { nama: 'Pengadaan Komputer & ATK', status: 'Selesai', periode: 'Apr 2026' },
    ],
    kesehatan: [
        { nama: 'Posyandu & PMT Balita', status: 'Berjalan', periode: 'Sepanjang 2026' },
        { nama: 'BLT Dana Desa', status: 'Berjalan', periode: 'Tahap 1–2 2026' },
        { nama: 'Pembangunan Poskesdes', status: 'Selesai', periode: 'Agu 2026' },
        { nama: 'Bantuan Lansia & Disabilitas', status: 'Direncanakan', periode: 'Triwulan I 2027' },
    ],
};

export const RIWAYAT_ANGGARAN = {
    2026: {
        infrastruktur: [{ tanggal: '2026-01-05', keterangan: 'Penetapan APBDes 2026: alokasi Rp500.000.000.' }],
        ekonomi: [{ tanggal: '2026-01-05', keterangan: 'Penetapan APBDes 2026: alokasi Rp200.000.000.' }],
        administrasi: [{ tanggal: '2026-01-05', keterangan: 'Penetapan APBDes 2026: alokasi Rp150.000.000.' }],
        kesehatan: [
            { tanggal: '2026-01-05', keterangan: 'Penetapan APBDes 2026: alokasi Rp225.000.000.' },
            { tanggal: '2026-06-30', keterangan: 'Perubahan APBDes: alokasi naik menjadi Rp250.000.000 untuk Poskesdes.' },
        ],
    },
    2025: {},
};

let urut = {};
const t = (tanggal, jenis, nama, keterangan, kategori, sektor, sumber, juta, lampiran = []) => {
    const th = tanggal.slice(0, 4);
    urut[th] = (urut[th] ?? 0) + 1;
    const id = `TRX-${th}-${String(urut[th]).padStart(4, '0')}`;
    return {
        id, tanggal, jenis, nama, keterangan, kategori, sektor, sumber, jumlah: juta * 1e6,
        lampiran: lampiran.map((l, i) => ({ id: `${id}-l${i}`, ...l })),
        ket_lampiran: lampiran.length ? 'Bukti transaksi terlampir.' : '',
        riwayat: [{ id: `${id}-r1`, waktu: `${tanggal}T09:00`, oleh: 'Ahmad Fauzi', aksi: 'Transaksi dicatat.' }],
    };
};
const kuitansi = (nama, ukuran = '420 KB') => [{ nama, tipe: 'dokumen', ukuran }];
const foto = (nama, ukuran = '1,4 MB') => [{ nama, tipe: 'foto', ukuran }];

export const TRANSAKSI_CONTOH = [
    t('2025-02-14', 'pemasukan', 'Penerimaan Dana Desa Tahap 1', 'Transfer RKUD ke rekening kas desa.', 'Dana Transfer', null, 'dana_desa', 250),
    t('2025-03-10', 'pengeluaran', 'Perbaikan Jalan Usaha Tani', 'Pengerasan jalan sepanjang 600 m.', 'Belanja Modal', 'infrastruktur', 'dana_desa', 120),
    t('2025-05-20', 'pemasukan', 'Penerimaan ADD Tahap 1', 'Transfer ADD semester I.', 'Dana Transfer', null, 'add', 120),
    t('2025-06-11', 'pengeluaran', 'Pelatihan Kelompok Tani', 'Narasumber dan konsumsi pelatihan.', 'Belanja Barang & Jasa', 'ekonomi', 'dana_desa', 60),
    t('2025-08-08', 'pengeluaran', 'Pengadaan Obat Posyandu', 'Obat dan vitamin balita.', 'Belanja Barang & Jasa', 'kesehatan', 'dana_desa', 90),
    t('2025-10-02', 'pemasukan', 'Penerimaan Dana Desa Tahap 2', 'Transfer RKUD ke rekening kas desa.', 'Dana Transfer', null, 'dana_desa', 200),
    t('2025-11-14', 'pengeluaran', 'Honor Perangkat Desa Triwulan IV', 'Honor Okt–Des 2025.', 'Belanja Pegawai', 'administrasi', 'add', 70),
    t('2025-12-05', 'pengeluaran', 'Pembangunan Drainase RT 02', 'Saluran air sepanjang 450 m.', 'Belanja Modal', 'infrastruktur', 'dana_desa', 150),

    t('2026-01-18', 'pengeluaran', 'Pengaspalan Jalan Dusun Karanganyar', 'Pengaspalan 1,2 km jalan penghubung dusun, termasuk bahan dan upah.', 'Belanja Modal', 'infrastruktur', 'dana_desa', 85, foto('foto-progres-jalan.jpg')),
    t('2026-01-30', 'pemasukan', 'Sewa Tanah Kas Desa', 'Penerimaan sewa tanah kas desa tahun berjalan.', 'Pendapatan Asli Desa', null, 'pad', 12, kuitansi('kuitansi-sewa-tkd.pdf')),
    t('2026-01-31', 'pengeluaran', 'Honor Perangkat Desa Januari', 'Honor 12 perangkat desa.', 'Belanja Pegawai', 'administrasi', 'add', 20),
    t('2026-02-10', 'pengeluaran', 'Penyertaan Modal BUMDes', 'Modal usaha BUMDes untuk unit simpan pinjam.', 'Belanja Modal', 'ekonomi', 'dana_desa', 50, kuitansi('berita-acara-modal-bumdes.pdf', '610 KB')),
    t('2026-02-15', 'pemasukan', 'Penerimaan ADD Tahap 1', 'Transfer ADD semester I ke rekening kas desa.', 'Dana Transfer', null, 'add', 150),
    t('2026-02-20', 'pengeluaran', 'Kegiatan Posyandu dan PMT Balita', 'Pemberian makanan tambahan untuk 84 balita.', 'Belanja Barang & Jasa', 'kesehatan', 'dana_desa', 25),
    t('2026-03-05', 'pemasukan', 'Penerimaan Dana Desa Tahap 1', 'Transfer Dana Desa tahap 1 dari RKUN ke RKD.', 'Dana Transfer', null, 'dana_desa', 300, kuitansi('bukti-transfer-dd-tahap-1.pdf', '380 KB')),
    t('2026-03-12', 'pengeluaran', 'Pembangunan Talud Sungai RT 04', 'Talud pasangan batu sepanjang 140 m.', 'Belanja Modal', 'infrastruktur', 'dana_desa', 70, foto('talud-rt04.jpg', '2,1 MB')),
    t('2026-03-28', 'pengeluaran', 'BLT Dana Desa Tahap 1', 'BLT untuk 40 keluarga penerima manfaat.', 'Bantuan Sosial', 'kesehatan', 'dana_desa', 60, kuitansi('daftar-penerima-blt-1.pdf')),
    t('2026-04-05', 'pengeluaran', 'Pengadaan Komputer dan ATK Kantor Desa', 'Tiga unit komputer dan perlengkapan kantor.', 'Belanja Barang & Jasa', 'administrasi', 'add', 18),
    t('2026-04-17', 'pemasukan', 'Bantuan Keuangan Provinsi', 'Bantuan keuangan khusus infrastruktur desa.', 'Bantuan Keuangan', null, 'bantuan', 120, kuitansi('sk-bantuan-keuangan.pdf', '520 KB')),
    t('2026-04-22', 'pengeluaran', 'Pelatihan UMKM Warga', 'Pelatihan kemasan dan pemasaran daring, 35 peserta.', 'Belanja Barang & Jasa', 'ekonomi', 'add', 15),
    t('2026-05-09', 'pengeluaran', 'Rehabilitasi Gorong-gorong Drainase', 'Perbaikan gorong-gorong di tiga titik.', 'Belanja Modal', 'infrastruktur', 'dana_desa', 40),
    t('2026-05-27', 'pemasukan', 'Pendapatan Wisata Embung', 'Retribusi tiket dan parkir wisata embung.', 'Pendapatan Asli Desa', null, 'pad', 8),
    t('2026-06-14', 'pengeluaran', 'Bantuan Alat Kelompok Tani', 'Hand tractor dan pompa air untuk dua kelompok tani.', 'Bantuan Sosial', 'ekonomi', 'dana_desa', 30, foto('serah-terima-alat-tani.jpg')),
    t('2026-06-25', 'pemasukan', 'Bagi Hasil Pajak dan Retribusi', 'Bagian pajak dan retribusi daerah semester I.', 'Dana Transfer', null, 'bagi_hasil', 45),
    t('2026-07-10', 'pemasukan', 'Penerimaan Dana Desa Tahap 2', 'Transfer Dana Desa tahap 2 dari RKUN ke RKD.', 'Dana Transfer', null, 'dana_desa', 240, kuitansi('bukti-transfer-dd-tahap-2.pdf', '395 KB')),
    t('2026-07-21', 'pengeluaran', 'Pembangunan Jembatan Penghubung', 'Uang muka dan termin 1 jembatan beton 12 m.', 'Belanja Modal', 'infrastruktur', 'bantuan', 65, foto('progres-jembatan.jpg', '1,9 MB')),
    t('2026-07-31', 'pengeluaran', 'Honor Perangkat Desa Juli', 'Honor 12 perangkat desa.', 'Belanja Pegawai', 'administrasi', 'add', 20),
    t('2026-08-12', 'pengeluaran', 'Pembangunan Poskesdes', 'Bangunan Poskesdes 6 x 8 m.', 'Belanja Modal', 'kesehatan', 'dana_desa', 50, foto('poskesdes-fondasi.jpg')),
    t('2026-08-20', 'pemasukan', 'Penerimaan ADD Tahap 2', 'Transfer ADD semester II.', 'Dana Transfer', null, 'add', 100),
    t('2026-09-05', 'pengeluaran', 'Revitalisasi Pasar Desa', 'Perbaikan los dan saluran pasar desa.', 'Belanja Modal', 'ekonomi', 'pad', 25),
    t('2026-09-15', 'pemasukan', 'Retribusi Pasar Desa', 'Retribusi lapak pedagang triwulan III.', 'Pendapatan Asli Desa', null, 'pad', 14),
    t('2026-10-15', 'pengeluaran', 'Pemasangan Lampu Penerangan Jalan', '24 titik lampu jalan tenaga surya.', 'Belanja Modal', 'infrastruktur', 'dana_desa', 40),
    t('2026-10-22', 'pemasukan', 'Hibah Perusahaan Mitra', 'Sumbangan CSR untuk kegiatan desa.', 'Lainnya', null, 'lain', 5, kuitansi('surat-hibah-csr.pdf')),
    t('2026-10-31', 'pengeluaran', 'Honor Perangkat Desa Oktober', 'Honor 12 perangkat desa.', 'Belanja Pegawai', 'administrasi', 'add', 20),
    t('2026-11-18', 'pengeluaran', 'BLT Dana Desa Tahap 2', 'BLT untuk 40 keluarga penerima manfaat.', 'Bantuan Sosial', 'kesehatan', 'dana_desa', 40, kuitansi('daftar-penerima-blt-2.pdf')),
    t('2026-11-30', 'pemasukan', 'Setoran Laba BUMDes', 'Bagi hasil usaha BUMDes tahun berjalan.', 'Pendapatan Asli Desa', null, 'pad', 6),
    t('2026-12-02', 'pengeluaran', 'Biaya Operasional Kantor Desa', 'Listrik, internet, dan perlengkapan kantor.', 'Belanja Barang & Jasa', 'administrasi', 'add', 12),
];