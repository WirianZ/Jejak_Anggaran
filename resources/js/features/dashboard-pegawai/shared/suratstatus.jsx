// Status pengajuan surat. Kunci sama dengan kolom pengajuan_surat.status di database,
// dan warna konsisten di seluruh dashboard pegawai.
export const STATUS_SURAT = {
    diajukan: { label: 'Menunggu Verifikasi', kelas: 'bg-[#FEF9C3] text-[#854D0E] ring-[#FDE68A]' },
    diverifikasi: { label: 'Terverifikasi', kelas: 'bg-[#DBEAFE] text-[#1D4ED8] ring-[#BFDBFE]' },
    perbaikan: { label: 'Perlu Perbaikan', kelas: 'bg-[#FFEDD5] text-[#9A3412] ring-[#FED7AA]' },
    ttd: { label: 'Menunggu TTD', kelas: 'bg-[#F1ECFE] text-[#5B33C4] ring-[#D9CCFA]' },
    terbit: { label: 'Terbit', kelas: 'bg-[#DCFCE7] text-[#166534] ring-[#BBF7D0]' },
    ditolak: { label: 'Ditolak', kelas: 'bg-[#FEE2E2] text-[#991B1B] ring-[#FECACA]' },
};

export default function SuratStatusBadge({ status }) {
    const st = STATUS_SURAT[status] ?? { label: status, kelas: 'bg-surface text-body ring-line' };
    return (
        <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${st.kelas}`}>
            {st.label}
        </span>
    );
}
