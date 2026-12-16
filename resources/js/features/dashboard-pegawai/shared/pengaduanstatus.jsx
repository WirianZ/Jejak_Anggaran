import { CircleCheck, CircleX } from 'lucide-react';

// Status penanganan pengaduan. Selesai (hijau + centang) dan Ditolak (merah + silang)
// sengaja dibedakan warna DAN ikon agar tidak tertukar.
export const STATUS_PENGADUAN = {
    baru: { label: 'Baru', kelas: 'border-blue-200/80 bg-blue-50 text-blue-700' },
    diselidiki: { label: 'Sedang Diselidiki', kelas: 'border-amber-200/80 bg-amber-50 text-amber-700' },
    diproses: { label: 'Sedang Diproses', kelas: 'border-violet-200/80 bg-violet-50 text-violet-700' },
    menunggu_info: { label: 'Menunggu Informasi', kelas: 'border-orange-200/80 bg-orange-50 text-orange-700' },
    selesai: { label: 'Selesai', kelas: 'border-emerald-200/80 bg-emerald-50 text-emerald-700', ikon: CircleCheck },
    ditolak: { label: 'Ditolak', kelas: 'border-rose-200/80 bg-rose-50 text-rose-700', ikon: CircleX },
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
    const st = STATUS_PENGADUAN[status] ?? { label: status, kelas: 'border-slate-200 bg-slate-50 text-slate-600' };
    const Ikon = st.ikon;
    return (
        <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${st.kelas}`}>
            {Ikon && <Ikon className="h-3 w-3 shrink-0" aria-hidden="true" />}
            {st.label}
        </span>
    );
}