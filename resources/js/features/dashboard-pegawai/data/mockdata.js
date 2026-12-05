/* ------------------------------------------------------------------ *
 * DATA CONTOH untuk dashboard pegawai. Bukan data asli.
 * Dipakai hanya bila server belum mengirim props. Hapus file ini setelah
 * backend siap, lalu kirim lewat props Inertia:
 *   props.user       -> { nama_lengkap, role, email, jabatan, status }
 *   props.pengajuan  -> [{ nomor, pemohon, jenis, tanggal: 'YYYY-MM-DD', status }]
 *   props.statistik  -> { total, menunggu, diproses, selesai, perubahan?: {...} }  (opsional)
 *   props.notifikasi -> [{ id, judul, waktu, dibaca }]
 * status surat: 'menunggu' | 'perbaikan' | 'diproses' | 'selesai' | 'ditolak'
 * ------------------------------------------------------------------ */

export const PENGAJUAN_CONTOH = [
    { nomor: 'PG-2026-0151', pemohon: 'Budi Santoso', jenis: 'Surat Keterangan Domisili', tanggal: '2026-12-05', status: 'menunggu' },
    { nomor: 'PG-2026-0150', pemohon: 'Siti Aminah', jenis: 'Surat Keterangan Usaha', tanggal: '2026-12-04', status: 'menunggu' },
    { nomor: 'PG-2026-0149', pemohon: 'Ahmad Fauzi', jenis: 'Surat Keterangan Tidak Mampu', tanggal: '2026-12-04', status: 'diproses' },
    { nomor: 'PG-2026-0148', pemohon: 'Dewi Lestari', jenis: 'Surat Pengantar KTP-el', tanggal: '2026-12-03', status: 'perbaikan' },
    { nomor: 'PG-2026-0147', pemohon: 'Rudi Hartono', jenis: 'Surat Pengantar SKCK', tanggal: '2026-12-03', status: 'diproses' },
    { nomor: 'PG-2026-0146', pemohon: 'Nur Hidayah', jenis: 'Surat Keterangan Domisili', tanggal: '2026-12-02', status: 'selesai' },
    { nomor: 'PG-2026-0145', pemohon: 'Agus Salim', jenis: 'Surat Keterangan Usaha', tanggal: '2026-12-02', status: 'selesai' },
    { nomor: 'PG-2026-0144', pemohon: 'Lina Marlina', jenis: 'Surat Keterangan Kelahiran', tanggal: '2026-12-01', status: 'ditolak' },
    { nomor: 'PG-2026-0143', pemohon: 'Joko Widodo', jenis: 'Surat Keterangan Tidak Mampu', tanggal: '2026-11-30', status: 'selesai' },
    { nomor: 'PG-2026-0142', pemohon: 'Fitri Handayani', jenis: 'Surat Pengantar Nikah', tanggal: '2026-11-29', status: 'selesai' },
    { nomor: 'PG-2026-0141', pemohon: 'Hendra Gunawan', jenis: 'Surat Keterangan Domisili', tanggal: '2026-11-28', status: 'menunggu' },
    { nomor: 'PG-2026-0140', pemohon: 'Maya Sari', jenis: 'Surat Pengantar KTP-el', tanggal: '2026-11-27', status: 'selesai' },
];

export const NOTIFIKASI_CONTOH = [
    { id: 1, judul: 'Pengajuan baru dari Budi Santoso', waktu: '5 menit lalu', dibaca: false },
    { id: 2, judul: 'Pengajuan Siti Aminah menunggu verifikasi', waktu: '1 jam lalu', dibaca: false },
    { id: 3, judul: 'Dewi Lestari mengirim perbaikan data', waktu: 'Kemarin', dibaca: true },
];