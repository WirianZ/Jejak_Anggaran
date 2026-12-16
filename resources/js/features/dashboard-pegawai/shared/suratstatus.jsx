// Status pengajuan surat. Kunci sama dengan kolom pengajuan_surat.status di database,
// dan warna konsisten di seluruh dashboard pegawai.
export const STATUS_SURAT = {
    diajukan: { label: 'Menunggu Verifikasi', kelas: 'border-amber-200/80 bg-amber-50 text-amber-700' },
    diverifikasi: { label: 'Terverifikasi', kelas: 'border-blue-200/80 bg-blue-50 text-blue-700' },
    perbaikan: { label: 'Perlu Perbaikan', kelas: 'border-orange-200/80 bg-orange-50 text-orange-700' },
    ttd: { label: 'Menunggu TTD', kelas: 'border-indigo-200/80 bg-indigo-50 text-indigo-700' },
    terbit: { label: 'Terbit', kelas: 'border-emerald-200/80 bg-emerald-50 text-emerald-700' },
    ditolak: { label: 'Ditolak', kelas: 'border-rose-200/80 bg-rose-50 text-rose-700' },
};

export default function SuratStatusBadge({ status }) {
    const st = STATUS_SURAT[status] ?? { label: status, kelas: 'border-slate-200 bg-slate-50 text-slate-600' };
    return (
        <span className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${st.kelas}`}>
            {st.label}
        </span>
    );
}
