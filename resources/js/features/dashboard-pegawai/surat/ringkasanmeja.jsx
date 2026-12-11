import { BellRing, ClipboardList, RefreshCcw } from 'lucide-react';
import StatCard from '../../../components/ui/statcard';

// Judul halaman dan tiga angka ringkas. Semua angka dihitung dari `hitung` (jumlah per status dari server).
//   Pengajuan baru     : status diajukan (belum diperiksa pegawai)
//   Sedang diproses    : terverifikasi, perlu perbaikan, atau menunggu TTD
export default function RingkasanMeja({ hitung }) {
    const n = (k) => Number(hitung?.[k] ?? 0);
    const total = Object.values(hitung ?? {}).reduce((a, b) => a + Number(b), 0);
    const baru = n('diajukan');
    const diproses = n('diverifikasi') + n('perbaikan') + n('ttd');

    return (
        <>
            <header>
                <h1 className="text-2xl font-bold tracking-[-0.01em] text-navy">Meja Kerja Surat</h1>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">
                    Pantau, periksa, dan proses pengajuan surat dari warga. Jenis surat, persyaratan, dan template diatur di Master Jenis Surat.
                </p>
            </header>

            <section aria-label="Ringkasan pengajuan" className="grid gap-3 sm:grid-cols-3 sm:gap-4">
                <StatCard label="Total Pengajuan" nilai={total} warna="bg-[#EAF2FF] text-cta" ikon={<ClipboardList className="h-6 w-6" aria-hidden="true" />} />
                <StatCard label="Pengajuan Baru" nilai={baru} warna="bg-[#FFF7E6] text-[#9A5B00]" ikon={<BellRing className="h-6 w-6" aria-hidden="true" />} />
                <StatCard label="Sedang Diproses" nilai={diproses} warna="bg-[#F1ECFE] text-[#5B33C4]" ikon={<RefreshCcw className="h-6 w-6" aria-hidden="true" />} />
            </section>
        </>
    );
}
