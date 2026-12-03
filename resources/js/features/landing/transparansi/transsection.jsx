import { Landmark, Wallet, PiggyBank, TrendingUp, CheckCircle2, BadgeCheck } from 'lucide-react';
import TransparencyHeader from './transheader';
import SummaryCard from './summarycard';
import AllocationBar from './allocationbar';
import TransTabs from './transtabs';
import { TransparencyBackdrop } from '../../../components/ui/backdrops';
import {
    budgetMeta,
    paguTotal,
    spendingAllocations,
    buildSummary,
    formatRupiah,
    formatPercent,
} from './transdata';

// Semua prop opsional. Kirim dari Laravel lewat Inertia bila data sudah dinamis.
export default function TransparencySection({
    meta = budgetMeta,
    pagu = paguTotal,
    allocations = spendingAllocations,
}) {
    const s = buildSummary(pagu, allocations);

    const cards = [
        {
            id: 'pagu',
            icon: Landmark,
            label: 'Total Pendapatan Desa (PAGU)',
            tag: `APBDes ${meta.year}`,
            value: formatRupiah(s.pagu),
            footIcon: BadgeCheck,
            footText: `Anggaran penuh tahun ${meta.year}`,
        },
        {
            id: 'realisasi',
            icon: Wallet,
            label: 'Realisasi Belanja',
            tag: meta.termin,
            value: formatRupiah(s.realisasi),
            footIcon: TrendingUp,
            footText: `${formatPercent(s.realisasiPct)} dari PAGU terserap`,
        },
        {
            id: 'sisa',
            icon: PiggyBank,
            label: 'Sisa Kas Desa',
            tag: 'Belum terpakai',
            value: formatRupiah(s.sisa),
            footIcon: CheckCircle2,
            footText: `${formatPercent(s.sisaPct)} dari PAGU tersedia`,
            tone: 'success',
        },
    ];

    return (
        <section
            id="transparansi-anggaran"
            aria-labelledby="transparansi-title"
            // Mulai dari white agar menyambung dengan akhir gradient section katalog di atasnya
            className="relative -mt-px overflow-hidden bg-gradient-to-b from-white to-soft py-8 sm:py-10 lg:py-8"
        >
            <TransparencyBackdrop />

            <div className="relative mx-auto max-w-[1280px] px-5 sm:px-10">
                <TransparencyHeader
                    year={meta.year}
                    termin={meta.termin}
                    apbdesPdfUrl={meta.apbdesPdfUrl}
                    terminPdfUrl={meta.terminPdfUrl}
                />

                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-5">
                    {cards.map(({ id, ...card }) => (
                        <SummaryCard key={id} {...card} />
                    ))}
                </div>

                <div className="mt-4">
                    <AllocationBar allocations={allocations} total={s.realisasi} />
                </div>

                <div className="mt-8 lg:mt-8">
                    <TransTabs />
                </div>

            </div>
        </section>
    );
}
