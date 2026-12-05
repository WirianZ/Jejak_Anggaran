import { CheckCircle2, FileStack, Hourglass, Loader } from 'lucide-react';
import StatCard from '../../../components/ui/statcard';

// Empat kartu statistik. `statistik` dihitung dari daftar pengajuan atau dikirim server
// ({ total, menunggu, diproses, selesai, perubahan?: { total, menunggu, diproses, selesai } }).
export default function StatSection({ statistik, contoh }) {
    const p = statistik.perubahan ?? {};
    return (
        <section aria-label="Statistik pengajuan surat">
            {contoh && <p className="mb-2 text-xs font-medium text-muted">Angka dihitung dari data contoh.</p>}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
                <StatCard label="Total Pengajuan Surat" nilai={statistik.total} ikon={FileStack} warna="bg-soft text-cta" perubahan={p.total} />
                <StatCard label="Menunggu Verifikasi" nilai={statistik.menunggu} ikon={Hourglass} warna="bg-[#FEF9C3] text-[#854D0E]" perubahan={p.menunggu} />
                <StatCard label="Sedang Diproses" nilai={statistik.diproses} ikon={Loader} warna="bg-[#DBEAFE] text-[#1D4ED8]" perubahan={p.diproses} />
                <StatCard label="Surat Selesai" nilai={statistik.selesai} ikon={CheckCircle2} warna="bg-[#DCFCE7] text-[#166534]" perubahan={p.selesai} />
            </div>
        </section>
    );
}
