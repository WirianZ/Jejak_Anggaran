import { Landmark, Wallet, PiggyBank, TrendingUp, CheckCircle2, BadgeCheck } from 'lucide-react';
import TransparencyHeader from './transheader';
import SummaryCard from './summarycard';
import AllocationBar from './allocationbar';
import TransTabs from './transtabs';
import { TransparencyBackdrop } from '../../../components/ui/backdrops';
import { usePage } from '@inertiajs/react';
import CountUp from '../../../components/ui/countup';
import Reveal from '../../../components/ui/reveal';
import {
    budgetMeta,
    paguTotal,
    spendingAllocations,
    buildSummary,
    formatRupiah,
    formatPercent,
} from './transdata';

// Semua prop opsional. Kirim dari Laravel lewat Inertia bila data sudah dinamis.
export default function TransparencySection() {
    const t = usePage().props.transparansi;
    const meta = t?.meta ?? budgetMeta;
    const pagu = t?.pagu ?? paguTotal;
    const allocations = t?.allocations ?? spendingAllocations;
    const s = buildSummary(pagu, allocations);

    const cards = [
        {
            id: 'pagu',
            icon: Landmark,
            label: 'Total Pendapatan Desa (PAGU)',
            tag: `APBDes ${meta.year}`,
            value: <CountUp to={s.pagu} format={formatRupiah} />,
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
                <Reveal>
                    <TransparencyHeader
                        year={meta.year}
                        termin={meta.termin}
                        apbdesPdfUrl={meta.apbdesPdfUrl}
                        terminPdfUrl={meta.terminPdfUrl}
                    />
                </Reveal>

                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-5">
                    {cards.map(({ id, ...card }, i) => (
                        <Reveal key={id} delay={i * 80} className="h-full">
                            <SummaryCard {...card} />
                        </Reveal>
                    ))}
                </div>

                <div className="mt-4">
                    <Reveal>
                        <AllocationBar allocations={allocations} total={s.realisasi} />
                    </Reveal>
                </div>

                <div className="mt-8 lg:mt-8">
                    <Reveal>
                        <TransTabs />
                    </Reveal>
                </div>

            </div>
        </section>
    );
}
