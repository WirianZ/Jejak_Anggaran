import { CircleCheck, Inbox, Loader, Megaphone, Search } from 'lucide-react';
import StatCard from '../../../components/ui/statcard';

// StatCard di proyek ini menerima `ikon` berupa elemen siap pakai (bukan komponen).
// Lima kartu ringkasan. Dihitung dari laporan AKTIF + ARSIP agar angka total tidak turun saat diarsipkan.
export default function PengaduanStats({ semua }) {
    const n = (...st) => semua.filter((p) => st.includes(p.status)).length;
    return (
        <section aria-label="Ringkasan pengaduan" className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            <StatCard label="Total Pengaduan" nilai={semua.length} ikon={<Inbox className="h-6 w-6" aria-hidden="true" />} />
            <StatCard label="Laporan Baru" nilai={n('baru')} ikon={<Megaphone className="h-6 w-6" aria-hidden="true" />} warna="bg-[#DBEAFE] text-[#1D4ED8]" />
            <StatCard label="Sedang Diselidiki" nilai={n('diselidiki')} ikon={<Search className="h-6 w-6" aria-hidden="true" />} warna="bg-[#FEF3C7] text-[#92400E]" />
            <StatCard label="Sedang Diproses" nilai={n('diproses')} ikon={<Loader className="h-6 w-6" aria-hidden="true" />} warna="bg-[#EDE9FE] text-[#6D28D9]" />
            <StatCard label="Selesai" nilai={n('selesai')} ikon={<CircleCheck className="h-6 w-6" aria-hidden="true" />} warna="bg-[#DCFCE7] text-[#15803D]" />
        </section>
    );
}