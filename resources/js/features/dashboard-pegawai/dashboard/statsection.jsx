import Svg from '../../../components/ui/icon';
import StatCard from '../../../components/ui/statcard';

// Empat kartu statistik. `statistik` dihitung dari daftar pengajuan atau dikirim server
// ({ total, menunggu, diproses, selesai, perubahan?: { total, menunggu, diproses, selesai } }).
// Ikon dokumen, jam, dan centang sama dengan kartu ringkasan di dashboard warga (surat/suratsection.jsx).
// Ikon "Sedang Diproses" (dua panah melingkar) dibuat dengan gaya garis yang sama.
export default function StatSection({ statistik, contoh }) {
    const p = statistik.perubahan ?? {};
    return (
        <section aria-label="Statistik pengajuan surat">
            {contoh && <p className="mb-2 text-xs font-medium text-muted">Angka dihitung dari data contoh.</p>}
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
                <StatCard
                    label="Total Pengajuan Surat"
                    nilai={statistik.total}
                    warna="bg-[#EAF2FF] text-cta"
                    perubahan={p.total}
                    ikon={<Svg><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></Svg>}
                />
                <StatCard
                    label="Menunggu Verifikasi"
                    nilai={statistik.menunggu}
                    warna="bg-[#FFF7E6] text-[#9A5B00]"
                    perubahan={p.menunggu}
                    ikon={<Svg><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></Svg>}
                />
                <StatCard
                    label="Sedang Diproses"
                    nilai={statistik.diproses}
                    warna="bg-[#DBEAFE] text-[#1D4ED8]"
                    perubahan={p.diproses}
                    ikon={<Svg><path d="M19.5 12a7.5 7.5 0 0 1-13 5.1" /><path d="M4.5 12a7.5 7.5 0 0 1 13-5.1" /><path d="M17.5 3.5v3.8h-3.8M6.5 20.5v-3.8h3.8" /></Svg>}
                />
                <StatCard
                    label="Surat Selesai"
                    nilai={statistik.selesai}
                    warna="bg-[#ECFDF3] text-[#15803D]"
                    perubahan={p.selesai}
                    ikon={<Svg><circle cx="12" cy="12" r="8.5" /><path d="M8.5 12.3l2.4 2.4 4.6-5" /></Svg>}
                />
            </div>
        </section>
    );
}
