import { CircleCheck, CircleX } from 'lucide-react';

// Status penanganan pengaduan. Selesai (hijau + centang) dan Ditolak (merah + silang)
// sengaja dibedakan warna DAN ikon agar tidak tertukar.
export const STATUS_PENGADUAN = {
    baru: { label: 'Baru', kelas: 'bg-[#DBEAFE] text-[#1D4ED8] ring-[#BFDBFE]' },
    diselidiki: { label: 'Sedang Diselidiki', kelas: 'bg-[#FEF9C3] text-[#854D0E] ring-[#FDE68A]' },
    diproses: { label: 'Sedang Diproses', kelas: 'bg-[#EDE9FE] text-[#5B21B6] ring-[#DDD6FE]' },
    menunggu_info: { label: 'Menunggu Informasi', kelas: 'bg-[#FFEDD5] text-[#9A3412] ring-[#FED7AA]' },
    selesai: { label: 'Selesai', kelas: 'bg-[#DCFCE7] text-[#166534] ring-[#BBF7D0]', ikon: CircleCheck },
    ditolak: { label: 'Ditolak', kelas: 'bg-[#FEE2E2] text-[#991B1B] ring-[#FECACA]', ikon: CircleX },
};

export const URUTAN_STATUS = ['baru', 'diselidiki', 'diproses', 'menunggu_info', 'selesai', 'ditolak'];

// Perpindahan status yang boleh dilakukan pegawai lewat form tanggapan.
// Selesai dan Ditolak bersifat final. Penolakan memakai form tersendiri (BISA_TOLAK).
export const TRANSISI = {
    baru: ['diselidiki', 'diproses', 'menunggu_info'],
    diselidiki: ['diproses', 'menunggu_info'],
    diproses: ['menunggu_info', 'selesai'],
    menunggu_info: ['diselidiki', 'diproses'],
    selesai: [],
    ditolak: [],
};

// Menolak hanya setelah penyelidikan dimulai dan laporan belum dinyatakan valid.
export const BISA_TOLAK = ['diselidiki', 'menunggu_info'];
// Mengarsipkan hanya untuk laporan yang sudah final.
export const BISA_ARSIP = ['selesai', 'ditolak'];

export const KATEGORI_PENGADUAN = [
    'Dugaan Pungutan Liar',
    'Proyek Fisik Desa',
    'Pelayanan Publik',
    'Penyalahgunaan Anggaran',
    'Infrastruktur',
    'Lainnya',
];

export const ALASAN_TOLAK = [
    'Tidak ditemukan bukti yang cukup',
    'Di luar kewenangan pemerintah desa',
    'Laporan duplikat',
    'Informasi tambahan tidak dipenuhi pelapor',
    'Fakta di lapangan tidak sesuai laporan',
    'Lainnya',
];

export default function StatusBadge({ status }) {
    const st = STATUS_PENGADUAN[status] ?? { label: status, kelas: 'bg-surface text-body ring-line' };
    const Ikon = st.ikon;
    return (
        <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${st.kelas}`}>
            {Ikon && <Ikon className="h-3.5 w-3.5" aria-hidden="true" />}
            {st.label}
        </span>
    );
}