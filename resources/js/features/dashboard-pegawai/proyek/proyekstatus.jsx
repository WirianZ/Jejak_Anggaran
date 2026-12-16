import { CircleCheck, CircleX } from 'lucide-react';

// Warna status proyek dipakai SAMA di kartu, detail, form, dan statistik. Ubah di sini saja.
export const STATUS_PROYEK = {
    belum_dimulai: { label: 'Belum Dimulai', kelas: 'border-slate-200 bg-slate-50 text-slate-600', bar: 'bg-slate-400' },
    persiapan: { label: 'Persiapan', kelas: 'border-violet-200/80 bg-violet-50 text-violet-700', bar: 'bg-violet-500' },
    berjalan: { label: 'Sedang Berjalan', kelas: 'border-blue-200/80 bg-blue-50 text-blue-700', bar: 'bg-blue-600' },
    tertunda: { label: 'Tertunda', kelas: 'border-amber-200/80 bg-amber-50 text-amber-700', bar: 'bg-amber-500' },
    selesai: { label: 'Selesai', kelas: 'border-emerald-200/80 bg-emerald-50 text-emerald-700', bar: 'bg-emerald-500', ikon: CircleCheck },
};
export const URUTAN_STATUS_PROYEK = ['belum_dimulai', 'persiapan', 'berjalan', 'tertunda', 'selesai'];

// Status laporan audit warga.
export const STATUS_AUDIT = {
    baru: { label: 'Baru', kelas: 'border-blue-200/80 bg-blue-50 text-blue-700' },
    verifikasi: { label: 'Dalam Verifikasi', kelas: 'border-amber-200/80 bg-amber-50 text-amber-700' },
    ditindaklanjuti: { label: 'Sedang Ditindaklanjuti', kelas: 'border-violet-200/80 bg-violet-50 text-violet-700' },
    menunggu_info: { label: 'Menunggu Informasi', kelas: 'border-orange-200/80 bg-orange-50 text-orange-700' },
    selesai: { label: 'Selesai', kelas: 'border-emerald-200/80 bg-emerald-50 text-emerald-700', ikon: CircleCheck },
    tidak_dapat: { label: 'Tidak Dapat Ditindaklanjuti', kelas: 'border-rose-200/80 bg-rose-50 text-rose-700', ikon: CircleX },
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

const badge = (st) => {
    const Ikon = st.ikon;
    return (
        <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${st.kelas}`}>
            {Ikon && <Ikon className="h-3 w-3 shrink-0" aria-hidden="true" />}
            {st.label}
        </span>
    );
};
const NETRAL = { kelas: 'border-slate-200 bg-slate-50 text-slate-600' };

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
        <div role="progressbar" aria-label={label} aria-valuenow={n} aria-valuemin={0} aria-valuemax={100} className={`w-full overflow-hidden rounded-full bg-slate-100 ${tinggi}`}>
            <div className={`h-full rounded-full transition-[width] duration-500 ${STATUS_PROYEK[status]?.bar ?? 'bg-blue-600'}`} style={{ width: `${n}%` }} />
        </div>
    );
}
