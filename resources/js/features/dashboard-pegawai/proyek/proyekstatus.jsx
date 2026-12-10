import { CircleCheck, CircleX } from 'lucide-react';

// Warna status proyek dipakai SAMA di kartu, detail, form, dan statistik. Ubah di sini saja.
export const STATUS_PROYEK = {
    belum_dimulai: { label: 'Belum Dimulai', kelas: 'bg-[#F1F5F9] text-[#475569] ring-[#E2E8F0]', bar: 'bg-[#94A3B8]' },
    persiapan: { label: 'Persiapan', kelas: 'bg-[#EDE9FE] text-[#5B21B6] ring-[#DDD6FE]', bar: 'bg-[#8B5CF6]' },
    berjalan: { label: 'Sedang Berjalan', kelas: 'bg-[#DBEAFE] text-[#1D4ED8] ring-[#BFDBFE]', bar: 'bg-cta' },
    tertunda: { label: 'Tertunda', kelas: 'bg-[#FEF3C7] text-[#92400E] ring-[#FDE68A]', bar: 'bg-[#F59E0B]' },
    selesai: { label: 'Selesai', kelas: 'bg-[#DCFCE7] text-[#166534] ring-[#BBF7D0]', bar: 'bg-[#16A34A]', ikon: CircleCheck },
};
export const URUTAN_STATUS_PROYEK = ['belum_dimulai', 'persiapan', 'berjalan', 'tertunda', 'selesai'];

// Status laporan audit warga.
export const STATUS_AUDIT = {
    baru: { label: 'Baru', kelas: 'bg-[#DBEAFE] text-[#1D4ED8] ring-[#BFDBFE]' },
    verifikasi: { label: 'Dalam Verifikasi', kelas: 'bg-[#FEF9C3] text-[#854D0E] ring-[#FDE68A]' },
    ditindaklanjuti: { label: 'Sedang Ditindaklanjuti', kelas: 'bg-[#EDE9FE] text-[#5B21B6] ring-[#DDD6FE]' },
    menunggu_info: { label: 'Menunggu Informasi', kelas: 'bg-[#FFEDD5] text-[#9A3412] ring-[#FED7AA]' },
    selesai: { label: 'Selesai', kelas: 'bg-[#DCFCE7] text-[#166534] ring-[#BBF7D0]', ikon: CircleCheck },
    tidak_dapat: { label: 'Tidak Dapat Ditindaklanjuti', kelas: 'bg-[#FEE2E2] text-[#991B1B] ring-[#FECACA]', ikon: CircleX },
};
export const URUTAN_STATUS_AUDIT = ['baru', 'verifikasi', 'ditindaklanjuti', 'menunggu_info', 'selesai', 'tidak_dapat'];

// Perpindahan status audit yang boleh dilakukan pegawai. Selesai dan Tidak Dapat Ditindaklanjuti bersifat final.
export const TRANSISI_AUDIT = {
    baru: ['verifikasi', 'tidak_dapat'],
    verifikasi: ['ditindaklanjuti', 'menunggu_info', 'tidak_dapat'],
    ditindaklanjuti: ['menunggu_info', 'selesai'],
    menunggu_info: ['verifikasi', 'ditindaklanjuti', 'tidak_dapat'],
    selesai: [],
    tidak_dapat: [],
};
// Laporan yang sedang dikerjakan (dihitung sebagai "diproses" di statistik).
export const AUDIT_DIPROSES = ['verifikasi', 'ditindaklanjuti', 'menunggu_info'];

const badge = (st, ikonKelas = 'h-3.5 w-3.5') => {
    const Ikon = st.ikon;
    return (
        <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${st.kelas}`}>
            {Ikon && <Ikon className={ikonKelas} aria-hidden="true" />}
            {st.label}
        </span>
    );
};
const NETRAL = { kelas: 'bg-surface text-body ring-line' };

export default function ProyekStatusBadge({ status }) {
    return badge(STATUS_PROYEK[status] ?? { ...NETRAL, label: status });
}

export function AuditStatusBadge({ status }) {
    return badge(STATUS_AUDIT[status] ?? { ...NETRAL, label: status });
}

// Bar progres. Warna mengikuti status proyek; teks persen ditulis terpisah agar tetap terbaca.
export function ProgressBar({ nilai = 0, status = 'berjalan', tinggi = 'h-2', label = 'Progres pembangunan' }) {
    const n = Math.max(0, Math.min(100, Number(nilai) || 0));
    return (
        <div role="progressbar" aria-label={label} aria-valuenow={n} aria-valuemin={0} aria-valuemax={100} className={`w-full overflow-hidden rounded-full bg-[#E8EEF5] ${tinggi}`}>
            <div className={`h-full rounded-full transition-[width] duration-500 ${STATUS_PROYEK[status]?.bar ?? 'bg-cta'}`} style={{ width: `${n}%` }} />
        </div>
    );
}
