/* ------------------------------------------------------------------ *
 * DATA CONTOH pengaduan & anti pungli. BUKAN data asli.
 * Dipakai hanya bila server belum mengirim props.pengaduan. Hapus file ini setelah backend siap.
 *
 * Bentuk satu pengaduan (props.pengaduan = array dari objek ini):
 * {
 *   kode, subjek, deskripsi, kategori, tanggal: 'YYYY-MM-DD',
 *   status: 'baru'|'diselidiki'|'diproses'|'menunggu_info'|'selesai'|'ditolak',
 *   diarsipkan: bool,            // true = hanya hilang dari daftar aktif pegawai, TIDAK dihapus
 *   ditangani_oleh: string|null,
 *   pelapor: { nama, nik, hp, anonim },
 *   lampiran: [{ id, nama, tipe: 'foto'|'dokumen', ukuran }],
 *   komunikasi: [{ id, dari: 'warga'|'pegawai', nama, waktu: 'YYYY-MM-DDTHH:mm', isi }],
 *   riwayat: [{ id, waktu, jenis: 'dibuat'|'status'|'tanggapan'|'tolak'|'arsip'|'pulihkan', oleh, dari?, ke?, keterangan }],
 *   penolakan: null | { alasan, hasil_pemeriksaan, catatan_warga, tanggal, pegawai }
 * }
 * Isi asli laporan (subjek, deskripsi, pelapor, lampiran, komunikasi dari warga) tidak boleh diubah atau dihapus pegawai.
 * ------------------------------------------------------------------ */

let n = 0;
const id = () => `c${++n}`;
const dibuat = (waktu, nama) => ({ id: id(), waktu, jenis: 'dibuat', oleh: nama, keterangan: 'Laporan diterima sistem.' });
const status = (waktu, oleh, dari, ke, keterangan) => ({ id: id(), waktu, jenis: 'status', oleh, dari, ke, keterangan });
const tanggapan = (waktu, oleh, keterangan) => ({ id: id(), waktu, jenis: 'tanggapan', oleh, keterangan });
const warga = (waktu, nama, isi) => ({ id: id(), dari: 'warga', nama, waktu, isi });
const pegawai = (waktu, nama, isi) => ({ id: id(), dari: 'pegawai', nama, waktu, isi });

const PEG = 'Ahmad Fauzi';

export const PENGADUAN_CONTOH = [
    {
        kode: 'ADU-2026-0012',
        subjek: 'Pungutan biaya tambahan saat mengurus surat keterangan',
        deskripsi: 'Saya diminta membayar Rp50.000 oleh petugas loket saat mengurus surat keterangan domisili, padahal pengumuman di kantor desa menyebut layanan ini gratis. Tidak ada kuitansi yang diberikan.',
        kategori: 'Dugaan Pungutan Liar', tanggal: '2026-12-08', status: 'baru', diarsipkan: false, ditangani_oleh: null,
        pelapor: { nama: 'Budi Santoso', nik: '3300000000000012', hp: '081234560012', anonim: false },
        lampiran: [{ id: 'l1', nama: 'foto-pengumuman-loket.jpg', tipe: 'foto', ukuran: '1,2 MB' }],
        komunikasi: [],
        riwayat: [dibuat('2026-12-08T08:15', 'Budi Santoso')],
        penolakan: null,
    },
    {
        kode: 'ADU-2026-0011',
        subjek: 'Jalan penghubung Dusun Karanganyar berlubang parah',
        deskripsi: 'Jalan sepanjang kurang lebih 300 meter di depan balai dusun berlubang dalam dan sudah dua kali ada pengendara motor jatuh. Mohon segera diperbaiki sebelum musim hujan memuncak.',
        kategori: 'Infrastruktur', tanggal: '2026-12-07', status: 'baru', diarsipkan: false, ditangani_oleh: null,
        pelapor: { nama: 'Siti Aminah', nik: '3300000000000011', hp: '081234560011', anonim: false },
        lampiran: [
            { id: 'l1', nama: 'jalan-berlubang-1.jpg', tipe: 'foto', ukuran: '2,4 MB' },
            { id: 'l2', nama: 'jalan-berlubang-2.jpg', tipe: 'foto', ukuran: '2,1 MB' },
        ],
        komunikasi: [],
        riwayat: [dibuat('2026-12-07T19:40', 'Siti Aminah')],
        penolakan: null,
    },
    {
        kode: 'ADU-2026-0010',
        subjek: 'Dugaan penggelembungan biaya pembangunan talud sungai',
        deskripsi: 'Papan proyek menyebut anggaran Rp180 juta, tetapi volume pekerjaan di lapangan terlihat jauh lebih kecil dari yang tertera. Saya khawatir ada penyimpangan anggaran.',
        kategori: 'Penyalahgunaan Anggaran', tanggal: '2026-12-05', status: 'diselidiki', diarsipkan: false, ditangani_oleh: PEG,
        pelapor: { nama: 'Pelapor Anonim', nik: '', hp: '', anonim: true },
        lampiran: [{ id: 'l1', nama: 'papan-proyek-talud.jpg', tipe: 'foto', ukuran: '1,8 MB' }, { id: 'l2', nama: 'catatan-volume-pekerjaan.pdf', tipe: 'dokumen', ukuran: '340 KB' }],
        komunikasi: [
            pegawai('2026-12-06T10:05', PEG, 'Terima kasih atas laporannya. Kami sedang mencocokkan volume pekerjaan dengan dokumen RAB desa.'),
        ],
        riwayat: [
            dibuat('2026-12-05T21:02', 'Pelapor Anonim'),
            status('2026-12-06T10:05', PEG, 'baru', 'diselidiki', 'Penyelidikan dimulai: pencocokan RAB dan kondisi lapangan.'),
        ],
        penolakan: null,
    },
    {
        kode: 'ADU-2026-0009',
        subjek: 'Antrean layanan KTP-el tidak sesuai urutan',
        deskripsi: 'Beberapa warga yang datang belakangan dilayani lebih dulu tanpa alasan jelas. Kami yang sudah menunggu sejak pagi baru dilayani menjelang tutup.',
        kategori: 'Pelayanan Publik', tanggal: '2026-12-04', status: 'diproses', diarsipkan: false, ditangani_oleh: PEG,
        pelapor: { nama: 'Rudi Hartono', nik: '3300000000000009', hp: '081234560009', anonim: false },
        lampiran: [],
        komunikasi: [
            pegawai('2026-12-05T09:30', PEG, 'Laporan Bapak kami terima. Kami sedang menyusun nomor antrean tertulis untuk loket layanan.'),
            warga('2026-12-05T11:12', 'Rudi Hartono', 'Terima kasih, semoga cepat diterapkan.'),
        ],
        riwayat: [
            dibuat('2026-12-04T14:20', 'Rudi Hartono'),
            status('2026-12-05T09:30', PEG, 'baru', 'diproses', 'Menyusun sistem antrean tertulis di loket.'),
        ],
        penolakan: null,
    },
    {
        kode: 'ADU-2026-0008',
        subjek: 'Gorong-gorong proyek drainase belum selesai, air meluap ke rumah',
        deskripsi: 'Proyek drainase di RT 04 dikerjakan setengah jalan dan ditinggalkan. Saat hujan air meluap ke halaman rumah warga.',
        kategori: 'Proyek Fisik Desa', tanggal: '2026-12-03', status: 'menunggu_info', diarsipkan: false, ditangani_oleh: PEG,
        pelapor: { nama: 'Dewi Lestari', nik: '3300000000000008', hp: '081234560008', anonim: false },
        lampiran: [{ id: 'l1', nama: 'drainase-rt04.jpg', tipe: 'foto', ukuran: '2,9 MB' }],
        komunikasi: [
            pegawai('2026-12-04T08:50', PEG, 'Mohon kirimkan foto yang menunjukkan batas awal dan akhir proyek, serta tanggal terakhir pekerja terlihat di lokasi.'),
        ],
        riwayat: [
            dibuat('2026-12-03T16:45', 'Dewi Lestari'),
            status('2026-12-04T08:50', PEG, 'baru', 'menunggu_info', 'Meminta foto batas proyek dan tanggal terakhir pekerja.'),
        ],
        penolakan: null,
    },
    {
        kode: 'ADU-2026-0007',
        subjek: 'Permintaan uang pelicin untuk mempercepat surat pengantar SKCK',
        deskripsi: 'Seorang oknum menawarkan jalur cepat dengan biaya Rp100.000 agar surat pengantar SKCK selesai di hari yang sama.',
        kategori: 'Dugaan Pungutan Liar', tanggal: '2026-12-02', status: 'diselidiki', diarsipkan: false, ditangani_oleh: PEG,
        pelapor: { nama: 'Agus Salim', nik: '3300000000000007', hp: '081234560007', anonim: false },
        lampiran: [{ id: 'l1', nama: 'tangkapan-pesan.png', tipe: 'foto', ukuran: '640 KB' }],
        komunikasi: [],
        riwayat: [
            dibuat('2026-12-02T10:10', 'Agus Salim'),
            status('2026-12-03T13:00', PEG, 'baru', 'diselidiki', 'Meminta keterangan petugas loket dan memeriksa log layanan.'),
        ],
        penolakan: null,
    },
    {
        kode: 'ADU-2026-0006',
        subjek: 'Lampu penerangan jalan utama desa mati sejak sebulan lalu',
        deskripsi: 'Sembilan titik lampu jalan di jalur utama desa mati. Kondisi gelap rawan kecelakaan dan pencurian.',
        kategori: 'Infrastruktur', tanggal: '2026-11-28', status: 'selesai', diarsipkan: false, ditangani_oleh: PEG,
        pelapor: { nama: 'Nur Hidayah', nik: '3300000000000006', hp: '081234560006', anonim: false },
        lampiran: [{ id: 'l1', nama: 'lampu-mati.jpg', tipe: 'foto', ukuran: '1,5 MB' }],
        komunikasi: [
            pegawai('2026-11-30T09:00', PEG, 'Perbaikan dijadwalkan Rabu. Kami sudah menghubungi teknisi PLN.'),
            pegawai('2026-12-03T15:30', PEG, 'Sembilan lampu sudah menyala kembali. Mohon kabari kami bila masih ada yang mati.'),
            warga('2026-12-03T18:05', 'Nur Hidayah', 'Sudah menyala semua. Terima kasih banyak!'),
        ],
        riwayat: [
            dibuat('2026-11-28T20:10', 'Nur Hidayah'),
            status('2026-11-30T09:00', PEG, 'baru', 'diproses', 'Teknisi dijadwalkan hari Rabu.'),
            status('2026-12-03T15:30', PEG, 'diproses', 'selesai', 'Seluruh lampu sudah menyala dan dikonfirmasi pelapor.'),
        ],
        penolakan: null,
    },
    {
        kode: 'ADU-2026-0005',
        subjek: 'Dugaan pemotongan dana bantuan pupuk oleh kelompok tani',
        deskripsi: 'Anggota kelompok tani hanya menerima separuh dari jatah pupuk bersubsidi yang diumumkan.',
        kategori: 'Penyalahgunaan Anggaran', tanggal: '2026-11-25', status: 'ditolak', diarsipkan: false, ditangani_oleh: PEG,
        pelapor: { nama: 'Joko Widodo', nik: '3300000000000005', hp: '081234560005', anonim: false },
        lampiran: [],
        komunikasi: [
            pegawai('2026-11-26T10:00', PEG, 'Kami meminta daftar penerima dan bukti jumlah pupuk yang Bapak terima. Mohon dikirim maksimal 3 hari.'),
            pegawai('2026-12-02T09:20', PEG, 'Laporan ditolak. Hasil pemeriksaan daftar penerima menunjukkan jatah sudah sesuai alokasi kelompok. Anda dapat melapor kembali jika memiliki bukti baru.'),
        ],
        riwayat: [
            dibuat('2026-11-25T07:50', 'Joko Widodo'),
            status('2026-11-26T10:00', PEG, 'baru', 'diselidiki', 'Memeriksa daftar penerima pupuk.'),
            status('2026-11-29T11:00', PEG, 'diselidiki', 'menunggu_info', 'Menunggu bukti jumlah pupuk dari pelapor. Batas 3 hari.'),
            { id: id(), waktu: '2026-12-02T09:20', jenis: 'tolak', oleh: PEG, keterangan: 'Fakta di lapangan tidak sesuai laporan.' },
        ],
        penolakan: {
            alasan: 'Fakta di lapangan tidak sesuai laporan',
            hasil_pemeriksaan: 'Daftar penerima dan berita acara distribusi menunjukkan seluruh anggota menerima jatah sesuai alokasi kelompok (10 kg per anggota). Pelapor tidak mengirim bukti tambahan dalam batas waktu yang diminta.',
            catatan_warga: 'Laporan ditolak karena hasil pemeriksaan menunjukkan jatah sudah sesuai alokasi. Anda dapat melapor kembali jika memiliki bukti baru.',
            tanggal: '2026-12-02', pegawai: PEG,
        },
    },
    {
        kode: 'ADU-2026-0004',
        subjek: 'Papan nama proyek jembatan desa tidak mencantumkan sumber dana',
        deskripsi: 'Papan proyek jembatan penghubung dusun tidak mencantumkan nilai kontrak dan sumber dana, sehingga warga tidak bisa memantau.',
        kategori: 'Proyek Fisik Desa', tanggal: '2026-11-20', status: 'selesai', diarsipkan: false, ditangani_oleh: PEG,
        pelapor: { nama: 'Fitri Handayani', nik: '3300000000000004', hp: '081234560004', anonim: false },
        lampiran: [{ id: 'l1', nama: 'papan-jembatan.jpg', tipe: 'foto', ukuran: '1,1 MB' }],
        komunikasi: [pegawai('2026-11-24T14:00', PEG, 'Papan proyek sudah diganti dan mencantumkan nilai kontrak serta sumber dana.')],
        riwayat: [
            dibuat('2026-11-20T09:30', 'Fitri Handayani'),
            status('2026-11-22T10:00', PEG, 'baru', 'diproses', 'Meminta pelaksana mengganti papan proyek.'),
            status('2026-11-24T14:00', PEG, 'diproses', 'selesai', 'Papan proyek baru terpasang.'),
        ],
        penolakan: null,
    },
    {
        kode: 'ADU-2026-0003',
        subjek: 'Jam layanan kantor desa sering tutup lebih awal',
        deskripsi: 'Kantor desa sering tutup sebelum jam 14.00 padahal jam layanan tertulis sampai 15.00.',
        kategori: 'Pelayanan Publik', tanggal: '2026-11-12', status: 'selesai', diarsipkan: true, ditangani_oleh: PEG,
        pelapor: { nama: 'Hendra Gunawan', nik: '3300000000000003', hp: '081234560003', anonim: false },
        lampiran: [],
        komunikasi: [pegawai('2026-11-15T09:00', PEG, 'Jadwal piket sudah diperbaiki. Layanan dibuka sampai pukul 15.00.')],
        riwayat: [
            dibuat('2026-11-12T15:10', 'Hendra Gunawan'),
            status('2026-11-15T09:00', PEG, 'baru', 'selesai', 'Jadwal piket diperbaiki.'),
            { id: id(), waktu: '2026-11-20T08:00', jenis: 'arsip', oleh: PEG, keterangan: 'Dipindahkan ke arsip pegawai; data laporan tetap tersimpan.' },
        ],
        penolakan: null,
    },
    {
        kode: 'ADU-2026-0002',
        subjek: 'Laporan sampah menumpuk di pinggir sungai',
        deskripsi: 'Sampah rumah tangga menumpuk di pinggir sungai dekat jembatan dan menimbulkan bau.',
        kategori: 'Lainnya', tanggal: '2026-11-05', status: 'ditolak', diarsipkan: true, ditangani_oleh: PEG,
        pelapor: { nama: 'Maya Sari', nik: '3300000000000002', hp: '081234560002', anonim: false },
        lampiran: [],
        komunikasi: [pegawai('2026-11-09T10:00', PEG, 'Lokasi berada di wilayah desa tetangga sehingga di luar kewenangan kami. Laporan sudah kami teruskan ke desa terkait.')],
        riwayat: [
            dibuat('2026-11-05T12:00', 'Maya Sari'),
            status('2026-11-06T09:00', PEG, 'baru', 'diselidiki', 'Memeriksa lokasi dan batas wilayah.'),
            { id: id(), waktu: '2026-11-09T10:00', jenis: 'tolak', oleh: PEG, keterangan: 'Di luar kewenangan pemerintah desa' },
            { id: id(), waktu: '2026-11-20T08:05', jenis: 'arsip', oleh: PEG, keterangan: 'Dipindahkan ke arsip pegawai; data laporan tetap tersimpan.' },
        ],
        penolakan: {
            alasan: 'Di luar kewenangan pemerintah desa',
            hasil_pemeriksaan: 'Hasil pengecekan batas wilayah menunjukkan lokasi tumpukan sampah berada di wilayah administratif desa tetangga.',
            catatan_warga: 'Lokasi berada di luar wilayah desa kami. Laporan sudah diteruskan ke pemerintah desa terkait.',
            tanggal: '2026-11-09', pegawai: PEG,
        },
    },
];