/* ------------------------------------------------------------------ *
 * Jenis surat yang bisa diajukan mandiri, beserta kolom tambahan tiap jenis.
 * Kolom tambahan dibuat dinamis dari `fields` (tipe: teks | angka | tanggal | pilih | area).
 * TODO(backend): daftar ini sebaiknya datang dari server (tabel jenis surat) agar petugas bisa mengubahnya.
 * ------------------------------------------------------------------ */

export const JENIS_SURAT = [
    {
        id: 'sktm', kode: 'SKTM', nama: 'Surat Keterangan Tidak Mampu (SKTM)',
        dokumen: 'Foto KK, foto KTP, dan surat pengantar RT/RW',
        fields: [
            { id: 'penghasilan', label: 'Penghasilan keluarga per bulan', tipe: 'pilih', opsi: ['Kurang dari Rp1.000.000', 'Rp1.000.000 – Rp2.000.000', 'Lebih dari Rp2.000.000'] },
            { id: 'tanggungan', label: 'Jumlah tanggungan keluarga', tipe: 'angka', placeholder: 'Contoh: 4', maks: 20 },
            { id: 'instansi', label: 'Instansi tujuan', tipe: 'teks', placeholder: 'Contoh: SMA Negeri 1 Ngoro' },
        ],
    },
    {
        id: 'skd', kode: 'SKD', nama: 'Surat Keterangan Domisili',
        dokumen: 'Foto KK dan foto KTP',
        fields: [
            { id: 'status_tinggal', label: 'Status tempat tinggal', tipe: 'pilih', opsi: ['Milik sendiri', 'Kontrak/sewa', 'Menumpang'] },
            { id: 'lama_tinggal', label: 'Lama tinggal di desa (tahun)', tipe: 'angka', placeholder: 'Contoh: 5', maks: 80 },
            { id: 'alamat', label: 'Alamat domisili', tipe: 'area', placeholder: 'Contoh: Dusun Krajan RT 03 RW 01' },
        ],
    },
    {
        id: 'sku', kode: 'SKU', nama: 'Surat Keterangan Usaha',
        dokumen: 'Foto KTP dan foto tempat usaha',
        fields: [
            { id: 'nama_usaha', label: 'Nama usaha', tipe: 'teks', placeholder: 'Contoh: Warung Makan Bu Siti' },
            { id: 'jenis_usaha', label: 'Bidang usaha', tipe: 'pilih', opsi: ['Perdagangan', 'Kuliner', 'Jasa', 'Pertanian/peternakan', 'Kerajinan'] },
            { id: 'lama_usaha', label: 'Lama usaha berjalan (tahun)', tipe: 'angka', placeholder: 'Contoh: 3', maks: 80 },
            { id: 'alamat_usaha', label: 'Alamat usaha', tipe: 'teks', placeholder: 'Contoh: Jl. Raya Krajan No. 12' },
        ],
    },
    {
        id: 'ktp', kode: 'SP', nama: 'Surat Pengantar KTP-el',
        dokumen: 'Foto KK dan fotokopi KTP lama (jika ada)',
        fields: [
            { id: 'jenis_urus', label: 'Jenis pengurusan', tipe: 'pilih', opsi: ['Perekaman baru', 'Perpanjangan/pembaruan data', 'KTP hilang', 'KTP rusak'] },
            { id: 'catatan_urus', label: 'Keterangan tambahan', tipe: 'area', placeholder: 'Contoh: Perubahan status perkawinan', opsional: true },
        ],
    },
    {
        id: 'skck', kode: 'SKCK', nama: 'Surat Pengantar SKCK',
        dokumen: 'Foto KTP, foto KK, dan pas foto 4×6',
        fields: [
            { id: 'tujuan_skck', label: 'Tujuan penerbitan SKCK', tipe: 'pilih', opsi: ['Melamar pekerjaan', 'Pendaftaran sekolah/kuliah', 'Visa/perjalanan', 'Lainnya'] },
            { id: 'instansi', label: 'Instansi/perusahaan tujuan', tipe: 'teks', placeholder: 'Contoh: PT Maju Jaya' },
        ],
    },
    {
        id: 'skl', kode: 'SKL', nama: 'Surat Keterangan Kelahiran',
        dokumen: 'Surat keterangan bidan/RS, foto KK, dan foto KTP orang tua',
        fields: [
            { id: 'nama_anak', label: 'Nama lengkap anak', tipe: 'teks', placeholder: 'Sesuai rencana akta' },
            { id: 'tgl_lahir', label: 'Tanggal lahir', tipe: 'tanggal' },
            { id: 'nama_ayah', label: 'Nama ayah', tipe: 'teks' },
            { id: 'nama_ibu', label: 'Nama ibu', tipe: 'teks' },
        ],
    },
];

export const cariJenis = (id) => JENIS_SURAT.find((j) => j.id === id);
