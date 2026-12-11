import { CircleCheck, Inbox, Loader, Megaphone } from 'lucide-react';
import StatCard from '../../../components/ui/statcard';
import { AUDIT_DIPROSES } from './proyekstatus';

// Ringkasan laporan audit satu proyek. "Diproses" = verifikasi + ditindaklanjuti + menunggu informasi.
export default function AuditStats({ audit }) {
    const n = (...st) => audit.filter((a) => st.includes(a.status)).length;
    return (
        <section aria-label="Ringkasan laporan audit" className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Total Laporan" nilai={audit.length} ikon={<Inbox className="h-6 w-6" aria-hidden="true" />} />
            <StatCard label="Laporan Baru" nilai={n('baru')} ikon={<Megaphone className="h-6 w-6" aria-hidden="true" />} warna="bg-[#DBEAFE] text-[#1D4ED8]" />
            <StatCard label="Sedang Diproses" nilai={n(...AUDIT_DIPROSES)} ikon={<Loader className="h-6 w-6" aria-hidden="true" />} warna="bg-[#EDE9FE] text-[#6D28D9]" />
            <StatCard label="Selesai" nilai={n('selesai')} ikon={<CircleCheck className="h-6 w-6" aria-hidden="true" />} warna="bg-[#DCFCE7] text-[#15803D]" />
        </section>
    );
}
