import { gambarContoh } from './proyekformat';

/* ------------------------------------------------------------------ *
 * DATA CONTOH Proyek Fisik & Audit. Bukan data asli.
 * Dipakai oleh proyekstore.js sampai backend siap. Bentuk data (untuk props Inertia nanti):
 *   proyek: { id, nama, kategori, deskripsi, lokasi, dusun, anggaran, sumberDana, tahun, terpakai,
 *             mulai, target, status, progres, foto,
 *             dokumentasi: [{ id, nama, url, keterangan, tanggal }],
 *             dokumen: [{ id, nama, ukuran }],
 *             rincian: [{ id, tanggal, uraian, kategori, jumlah }],
 *             riwayat: [{ id, waktu, oleh, aksi, detail }],
 *             audit: [{ id, judul, pelapor: { nama, anonim }, tanggal, isi, kategori, lokasi,
 *                       lampiran: [{ nama, jenis: 'foto' | 'dokumen' }], status,
 *                       tanggapan: [{ id, waktu, oleh, isi, jenis: 'tanggapan' | 'status' }] }] }
 * Tanggal 'YYYY-MM-DD', waktu 'YYYY-MM-DDTHH:mm'.
 * ------------------------------------------------------------------ */

export const KATEGORI_PROYEK = ['Infrastruktur Jalan', 'Drainase & Irigasi', 'Air Bersih & Sanitasi', 'Fasilitas Umum', 'Pendidikan & Kesehatan', 'Ekonomi Desa'];
export const DUSUN = ['Krajan', 'Sukamaju', 'Karangrejo', 'Sumberejo'];
export const SUMBER_DANA = ['Dana Desa (DD)', 'Alokasi Dana Desa (ADD)', 'Bagi Hasil Pajak & Retribusi', 'Bantuan Keuangan Kabupaten', 'Bantuan Keuangan Provinsi', 'Swadaya Masyarakat'];
export const TAHUN_ANGGARAN = [2027, 2026, 2025, 2024];
export const KATEGORI_BELANJA = ['Material', 'Upah Tukang', 'Peralatan', 'Operasional'];
export const KATEGORI_AUDIT = ['Kualitas Pekerjaan', 'Kesesuaian Volume', 'Penggunaan Anggaran', 'Keterlambatan', 'Keselamatan & Lingkungan', 'Lainnya'];

const rincian = (kode, daftar) => daftar.map(([tanggal, uraian, kategori, jumlah], i) => ({ id: `${kode}-r${i + 1}`, tanggal, uraian, kategori, jumlah }));
const foto = (kode, daftar) =>
    daftar.map(([tanggal, keterangan, a, b], i) => ({ id: `${kode}-f${i + 1}`, nama: `${kode}-foto-${i + 1}.jpg`, url: gambarContoh(keterangan, a, b), keterangan, tanggal }));
const jejak = (kode, daftar) => daftar.map(([waktu, oleh, aksi, detail], i) => ({ id: `${kode}-h${i + 1}`, waktu, oleh, aksi, detail }));

const A = { BIRU: ['#BFDBFE', '#EAF3FA'], HIJAU: ['#BBF7D0', '#ECFDF5'], UNGU: ['#DDD6FE', '#F5F3FF'], KUNING: ['#FDE68A', '#FFFBEB'], ABU: ['#CBD5E1', '#F1F5F9'] };

export const PROYEK_CONTOH = [
    {
        id: 'p-001', nama: 'Pembangunan Drainase Dusun Krajan', kategori: 'Drainase & Irigasi', dusun: 'Krajan', lokasi: 'Jl. Mawar, RT 03 / RW 01',
        deskripsi: 'Pembangunan saluran drainase beton sepanjang 320 meter untuk mengurangi genangan air di permukiman saat musim hujan.',
        anggaran: 150_000_000, terpakai: 97_500_000, sumberDana: 'Dana Desa (DD)', tahun: 2026, mulai: '2026-08-10', target: '2026-12-15', status: 'berjalan', progres: 65,
        foto: gambarContoh('Drainase Dusun Krajan', ...A.BIRU),
        dokumentasi: foto('p001', [['2026-08-12', 'Penggalian saluran tahap awal', ...A.KUNING], ['2026-09-20', 'Pemasangan U-ditch segmen 1', ...A.BIRU], ['2026-11-02', 'Pengecoran segmen 3', ...A.ABU]]),
        dokumen: [{ id: 'p001-d1', nama: 'RAB Drainase Krajan.pdf', ukuran: 412_000 }, { id: 'p001-d2', nama: 'Berita Acara Pemeriksaan Tahap 1.pdf', ukuran: 238_000 }],
        rincian: rincian('p001', [
            ['2026-08-11', 'Pembelian semen dan pasir', 'Material', 28_000_000],
            ['2026-08-25', 'Upah tukang tahap 1', 'Upah Tukang', 18_500_000],
            ['2026-09-18', 'Pembelian U-ditch precast', 'Material', 32_000_000],
            ['2026-10-05', 'Sewa alat pemadat dan molen', 'Peralatan', 7_000_000],
            ['2026-11-01', 'Upah tukang tahap 2', 'Upah Tukang', 12_000_000],
        ]),
        riwayat: jejak('p001', [
            ['2026-08-05T09:00', 'Ahmad Fauzi', 'Proyek dibuat', 'Proyek ditambahkan dengan status Persiapan.'],
            ['2026-08-10T08:30', 'Ahmad Fauzi', 'Status diubah', 'Status: Persiapan → Sedang Berjalan.'],
            ['2026-11-03T14:10', 'Siti Rahayu', 'Progres diperbarui', 'Progres: 50% → 65%. Dana digunakan: Rp 85.500.000 → Rp 97.500.000.'],
        ]),
        audit: [
            { id: 'a-001', judul: 'Saluran di RT 03 tidak sesuai ukuran', pelapor: { nama: 'Budi Santoso', anonim: false }, tanggal: '2026-11-05', kategori: 'Kesesuaian Volume', lokasi: 'RT 03 / RW 01',
              isi: 'Lebar saluran di depan rumah nomor 14 terlihat lebih sempit dibanding gambar rencana yang dipasang di papan proyek. Mohon dicek kembali ukurannya.',
              lampiran: [{ nama: 'saluran-rt03.jpg', jenis: 'foto' }], status: 'ditindaklanjuti',
              tanggapan: [{ id: 'a-001-t1', waktu: '2026-11-06T10:20', oleh: 'Siti Rahayu', isi: 'Terima kasih atas laporannya. Tim pengawas akan mengukur ulang pada Jumat.', jenis: 'tanggapan' }] },
            { id: 'a-002', judul: 'Material sisa menumpuk di bahu jalan', pelapor: { nama: 'Wahyu Hidayat', anonim: false }, tanggal: '2026-11-18', kategori: 'Keselamatan & Lingkungan', lokasi: 'Jl. Mawar',
              isi: 'Tumpukan pasir dan batu sisa pekerjaan menutupi sebagian jalan dan membahayakan pengendara motor pada malam hari.',
              lampiran: [], status: 'baru', tanggapan: [] },
            { id: 'a-003', judul: 'Pekerjaan berhenti beberapa hari', pelapor: { nama: '', anonim: true }, tanggal: '2026-10-12', kategori: 'Keterlambatan', lokasi: '',
              isi: 'Pekerja tidak terlihat selama sekitar satu minggu. Apakah ada kendala material?',
              lampiran: [], status: 'selesai',
              tanggapan: [{ id: 'a-003-t1', waktu: '2026-10-14T09:00', oleh: 'Ahmad Fauzi', isi: 'Ada keterlambatan pengiriman U-ditch. Material sudah datang dan pekerjaan dilanjutkan.', jenis: 'tanggapan' }, { id: 'a-003-t2', waktu: '2026-10-14T09:05', oleh: 'Ahmad Fauzi', isi: 'Status diubah dari Sedang Ditindaklanjuti menjadi Selesai.', jenis: 'status' }] },
        ],
    },
    {
        id: 'p-002', nama: 'Rabat Beton Jalan Lingkungan RT 05', kategori: 'Infrastruktur Jalan', dusun: 'Sukamaju', lokasi: 'Gang Melati, RT 05 / RW 02',
        deskripsi: 'Rabat beton sepanjang 450 meter, lebar 3 meter, tebal 15 cm, menghubungkan permukiman dengan jalan desa.',
        anggaran: 210_000_000, terpakai: 84_000_000, sumberDana: 'Alokasi Dana Desa (ADD)', tahun: 2026, mulai: '2026-09-15', target: '2027-01-30', status: 'berjalan', progres: 40,
        foto: gambarContoh('Rabat Beton RT 05', ...A.ABU),
        dokumentasi: foto('p002', [['2026-09-17', 'Pemasangan bekisting', ...A.ABU], ['2026-10-30', 'Pengecoran segmen pertama', ...A.KUNING]]),
        dokumen: [{ id: 'p002-d1', nama: 'Gambar Rencana Rabat Beton.pdf', ukuran: 905_000 }],
        rincian: rincian('p002', [
            ['2026-09-16', 'Pembelian besi wiremesh', 'Material', 36_000_000],
            ['2026-10-02', 'Pembelian beton ready mix', 'Material', 30_000_000],
            ['2026-10-20', 'Upah tukang tahap 1', 'Upah Tukang', 18_000_000],
        ]),
        riwayat: jejak('p002', [
            ['2026-09-01T10:00', 'Siti Rahayu', 'Proyek dibuat', 'Proyek ditambahkan dengan status Persiapan.'],
            ['2026-09-15T08:00', 'Siti Rahayu', 'Status diubah', 'Status: Persiapan → Sedang Berjalan.'],
        ]),
        audit: [
            { id: 'a-004', judul: 'Permukaan beton terlihat retak', pelapor: { nama: 'Sri Wahyuni', anonim: false }, tanggal: '2026-11-10', kategori: 'Kualitas Pekerjaan', lokasi: 'Gang Melati',
              isi: 'Segmen pertama sudah terlihat retak rambut padahal baru dicor dua minggu. Mohon diperiksa campuran dan perawatannya.',
              lampiran: [{ nama: 'retak-beton.jpg', jenis: 'foto' }, { nama: 'catatan-warga.pdf', jenis: 'dokumen' }], status: 'verifikasi', tanggapan: [] },
            { id: 'a-005', judul: 'Papan informasi proyek belum terpasang', pelapor: { nama: 'Agus Salim', anonim: false }, tanggal: '2026-09-25', kategori: 'Lainnya', lokasi: 'Gang Melati',
              isi: 'Warga belum bisa melihat nilai dan jangka waktu proyek karena papan informasi belum ada.',
              lampiran: [], status: 'menunggu_info',
              tanggapan: [{ id: 'a-005-t1', waktu: '2026-09-27T13:00', oleh: 'Siti Rahayu', isi: 'Apakah Bapak bisa menunjukkan titik lokasi yang dimaksud agar kami cek langsung?', jenis: 'tanggapan' }] },
        ],
    },
    {
        id: 'p-003', nama: 'Sumur Bor dan Reservoir Air Bersih', kategori: 'Air Bersih & Sanitasi', dusun: 'Karangrejo', lokasi: 'Lapangan Karangrejo, RT 01 / RW 03',
        deskripsi: 'Pembangunan sumur bor kedalaman 80 meter dengan reservoir 10.000 liter dan jaringan pipa ke 120 rumah.',
        anggaran: 275_000_000, terpakai: 262_400_000, sumberDana: 'Dana Desa (DD)', tahun: 2025, mulai: '2025-03-03', target: '2025-08-30', status: 'selesai', progres: 100,
        foto: gambarContoh('Sumur Bor Karangrejo', ...A.HIJAU),
        dokumentasi: foto('p003', [['2025-03-10', 'Pengeboran sumur', ...A.HIJAU], ['2025-08-20', 'Reservoir selesai dibangun', ...A.BIRU]]),
        dokumen: [{ id: 'p003-d1', nama: 'Berita Acara Serah Terima.pdf', ukuran: 321_000 }],
        rincian: rincian('p003', [
            ['2025-03-05', 'Jasa pengeboran', 'Upah Tukang', 120_000_000],
            ['2025-05-12', 'Pompa dan panel listrik', 'Peralatan', 62_400_000],
            ['2025-07-01', 'Pipa dan fitting', 'Material', 80_000_000],
        ]),
        riwayat: jejak('p003', [
            ['2025-02-20T09:00', 'Ahmad Fauzi', 'Proyek dibuat', 'Proyek ditambahkan dengan status Persiapan.'],
            ['2025-08-30T15:00', 'Ahmad Fauzi', 'Status diubah', 'Status: Sedang Berjalan → Selesai. Progres 100%.'],
        ]),
        audit: [
            { id: 'a-006', judul: 'Air keruh di beberapa rumah', pelapor: { nama: 'Dewi Lestari', anonim: false }, tanggal: '2025-09-12', kategori: 'Kualitas Pekerjaan', lokasi: 'RT 02 / RW 03',
              isi: 'Setelah proyek selesai, air di rumah kami sempat keruh selama dua hari.',
              lampiran: [], status: 'selesai',
              tanggapan: [{ id: 'a-006-t1', waktu: '2025-09-14T11:00', oleh: 'Ahmad Fauzi', isi: 'Pipa sudah dibilas. Air kembali jernih.', jenis: 'tanggapan' }] },
        ],
    },
    {
        id: 'p-004', nama: 'Renovasi Balai Dusun Sumberejo', kategori: 'Fasilitas Umum', dusun: 'Sumberejo', lokasi: 'Balai Dusun Sumberejo, RT 02 / RW 04',
        deskripsi: 'Perbaikan atap, plafon, lantai, dan toilet balai dusun agar layak dipakai untuk pertemuan warga dan posyandu.',
        anggaran: 180_000_000, terpakai: 9_000_000, sumberDana: 'Alokasi Dana Desa (ADD)', tahun: 2026, mulai: '2027-01-05', target: '2027-04-30', status: 'persiapan', progres: 5,
        foto: gambarContoh('Balai Dusun Sumberejo', ...A.UNGU),
        dokumentasi: foto('p004', [['2026-11-28', 'Kondisi atap sebelum renovasi', ...A.UNGU]]),
        dokumen: [],
        rincian: rincian('p004', [['2026-11-30', 'Survei dan penyusunan gambar kerja', 'Operasional', 9_000_000]]),
        riwayat: jejak('p004', [['2026-11-25T10:30', 'Siti Rahayu', 'Proyek dibuat', 'Proyek ditambahkan dengan status Persiapan.']]),
        audit: [],
    },
    {
        id: 'p-005', nama: 'Pembangunan Posyandu Terpadu', kategori: 'Pendidikan & Kesehatan', dusun: 'Sukamaju', lokasi: 'Tanah kas desa, RT 01 / RW 02',
        deskripsi: 'Gedung posyandu permanen dengan ruang timbang, ruang konseling, dan area bermain anak.',
        anggaran: 120_000_000, terpakai: 0, sumberDana: 'Dana Desa (DD)', tahun: 2027, mulai: '2027-02-01', target: '2027-06-30', status: 'belum_dimulai', progres: 0,
        foto: gambarContoh('Posyandu Terpadu', ...A.HIJAU),
        dokumentasi: [], dokumen: [], rincian: [],
        riwayat: jejak('p005', [['2026-12-01T09:15', 'Ahmad Fauzi', 'Proyek dibuat', 'Proyek ditambahkan dengan status Belum Dimulai.']]),
        audit: [],
    },
    {
        id: 'p-006', nama: 'Pengaspalan Jalan Penghubung Dusun', kategori: 'Infrastruktur Jalan', dusun: 'Karangrejo', lokasi: 'Ruas Karangrejo – Sumberejo, sepanjang 1,2 km',
        deskripsi: 'Pengaspalan jalan penghubung dua dusun, lebar 4 meter, termasuk pemasangan rambu dan marka.',
        anggaran: 480_000_000, terpakai: 190_000_000, sumberDana: 'Bantuan Keuangan Kabupaten', tahun: 2026, mulai: '2026-07-01', target: '2026-11-30', status: 'tertunda', progres: 35,
        foto: gambarContoh('Jalan Penghubung Dusun', ...A.KUNING),
        dokumentasi: foto('p006', [['2026-07-15', 'Pembersihan dan pemadatan badan jalan', ...A.KUNING], ['2026-09-05', 'Pekerjaan berhenti karena hujan', ...A.ABU]]),
        dokumen: [{ id: 'p006-d1', nama: 'Surat Perpanjangan Waktu.pdf', ukuran: 150_000 }],
        rincian: rincian('p006', [
            ['2026-07-03', 'Pembelian agregat dan batu', 'Material', 95_000_000],
            ['2026-07-20', 'Sewa alat berat', 'Peralatan', 55_000_000],
            ['2026-08-15', 'Upah pekerja', 'Upah Tukang', 40_000_000],
        ]),
        riwayat: jejak('p006', [
            ['2026-06-20T09:00', 'Ahmad Fauzi', 'Proyek dibuat', 'Proyek ditambahkan dengan status Persiapan.'],
            ['2026-07-01T08:00', 'Ahmad Fauzi', 'Status diubah', 'Status: Persiapan → Sedang Berjalan.'],
            ['2026-10-02T16:20', 'Siti Rahayu', 'Status diubah', 'Status: Sedang Berjalan → Tertunda. Menunggu pasokan aspal.'],
        ]),
        audit: [
            { id: 'a-007', judul: 'Jalan berlubang belum juga diaspal', pelapor: { nama: 'Heru Prasetyo', anonim: false }, tanggal: '2026-11-22', kategori: 'Keterlambatan', lokasi: 'Ruas Karangrejo – Sumberejo',
              isi: 'Jalan sudah dua bulan terbengkalai dan banyak yang jatuh dari motor. Kapan dilanjutkan?',
              lampiran: [{ nama: 'jalan-berlubang.jpg', jenis: 'foto' }], status: 'baru', tanggapan: [] },
        ],
    },
    {
        id: 'p-007', nama: 'Talud Penahan Tebing Sungai', kategori: 'Drainase & Irigasi', dusun: 'Sumberejo', lokasi: 'Tepi Sungai Kalimati, RT 03 / RW 04',
        deskripsi: 'Talud batu kali sepanjang 180 meter untuk mencegah longsor tebing yang mengancam rumah warga.',
        anggaran: 320_000_000, terpakai: 305_800_000, sumberDana: 'Bantuan Keuangan Provinsi', tahun: 2025, mulai: '2025-04-14', target: '2025-10-31', status: 'selesai', progres: 100,
        foto: gambarContoh('Talud Tebing Sungai', ...A.ABU),
        dokumentasi: foto('p007', [['2025-10-28', 'Talud selesai dibangun', ...A.ABU]]),
        dokumen: [{ id: 'p007-d1', nama: 'Laporan Akhir Pekerjaan.pdf', ukuran: 1_240_000 }],
        rincian: [],
        riwayat: jejak('p007', [['2025-10-31T14:00', 'Siti Rahayu', 'Status diubah', 'Status: Sedang Berjalan → Selesai. Progres 100%.']]),
        audit: [],
    },
    {
        id: 'p-008', nama: 'Pasar Desa Sederhana', kategori: 'Ekonomi Desa', dusun: 'Sukamaju', lokasi: 'Perempatan Sukamaju',
        deskripsi: 'Los pasar semi permanen untuk 24 pedagang lengkap dengan saluran air dan area parkir sepeda motor.',
        anggaran: 230_000_000, terpakai: 138_000_000, sumberDana: 'Bagi Hasil Pajak & Retribusi', tahun: 2026, mulai: '2026-08-20', target: '2027-02-28', status: 'berjalan', progres: 60,
        foto: gambarContoh('Pasar Desa Sederhana', ...A.KUNING),
        dokumentasi: foto('p008', [['2026-09-02', 'Pondasi los pasar', ...A.ABU], ['2026-11-12', 'Pemasangan rangka atap', ...A.BIRU]]),
        dokumen: [],
        rincian: rincian('p008', [
            ['2026-08-22', 'Pondasi dan sloof', 'Material', 52_000_000],
            ['2026-09-30', 'Rangka baja ringan', 'Material', 48_000_000],
            ['2026-10-25', 'Upah tukang', 'Upah Tukang', 38_000_000],
        ]),
        riwayat: jejak('p008', [['2026-08-20T09:30', 'Ahmad Fauzi', 'Proyek dibuat', 'Proyek ditambahkan dengan status Sedang Berjalan.']]),
        audit: [
            { id: 'a-008', judul: 'Penggunaan dana belum diumumkan', pelapor: { nama: 'Rina Marlina', anonim: false }, tanggal: '2026-11-15', kategori: 'Penggunaan Anggaran', lokasi: '',
              isi: 'Mohon dijelaskan rincian dana yang sudah terpakai karena belum ada pengumuman di balai desa.',
              lampiran: [], status: 'ditindaklanjuti', tanggapan: [{ id: 'a-008-t1', waktu: '2026-11-16T09:40', oleh: 'Siti Rahayu', isi: 'Rincian sedang kami susun dan akan ditempel di balai desa minggu ini.', jenis: 'tanggapan' }] },
        ],
    },
];
