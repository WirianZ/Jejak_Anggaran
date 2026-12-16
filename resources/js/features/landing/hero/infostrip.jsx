import { usePage } from '@inertiajs/react';
import { Clock, BadgeCheck, Landmark, HardHat } from 'lucide-react';
import { InfoStripBackdrop, InfoStripConnector } from '../../../components/ui/backdrops';
import CountUp from '../../../components/ui/countup';

function formatPaguKartu(pagu) {
    if (pagu >= 1_000_000_000) {
        const nilai = Number((pagu / 1_000_000_000).toFixed(1));
        return { value: `Rp ${nilai.toLocaleString('id-ID')} M`, count: { to: nilai, decimals: 1, prefix: 'Rp ', suffix: ' M' } };
    }
    if (pagu >= 1_000_000) {
        const nilai = Math.round(pagu / 1_000_000);
        return { value: `Rp ${nilai.toLocaleString('id-ID')} Jt`, count: { to: nilai, prefix: 'Rp ', suffix: ' Jt' } };
    }
    return { value: `Rp ${Number(pagu || 0).toLocaleString('id-ID')}`, count: null };
}

const DEFAULT_ITEMS = [
    {
        id: 'waktu-pelayanan',
        label: 'Waktu Pelayanan',
        value: '<30 menit',
        count: { to: 30, suffix: ' menit' },
        note: 'Rata-rata proses sejak berkas lengkap',
        icon: Clock,
    },
    {
        id: 'tarif-resmi',
        label: 'Tarif Resmi',
        value: 'Rp 0',
        note: 'Sesuai ketentuan layanan desa',
        icon: BadgeCheck,
    },
    {
        id: 'pagu-apbdes',
        label: 'Pagu APBDes',
        value: 'Rp 0',
        note: 'Total anggaran desa tahun berjalan',
        icon: Landmark,
    },
    {
        id: 'proyek-fisik',
        label: 'Proyek Fisik Aktif',
        value: '0 proyek',
        count: { to: 0, suffix: ' proyek' },
        note: 'Dapat dipantau langsung oleh warga',
        icon: HardHat,
    },
];

function InfoCard({ label, value, count, note, icon: Icon }) {
    return (
        <article className="relative flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition-colors hover:border-blue-200 hover:bg-white hover:shadow-sm">
            <div className="flex items-start justify-between gap-3">
                <h3 className="text-[11px] font-bold uppercase leading-tight tracking-wider text-slate-500">
                    {label}
                </h3>
                <span
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600"
                    aria-hidden="true"
                >
                    <Icon className="h-4 w-4" strokeWidth={2} />
                </span>
            </div>

            <p className="mt-3 text-2xl font-extrabold leading-none tracking-tight text-slate-900 tabular-nums sm:text-[28px]">
                {count ? <CountUp {...count} /> : value}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">{note}</p>
        </article>
    );
}

export default function InfoStrip({ items }) {
    const info = usePage().props.infoStrip;
    const paguFmt = formatPaguKartu(info?.pagu ?? 0);
    const proyekAktif = Number(info?.proyekAktif ?? 0);

    const daftar = items ?? DEFAULT_ITEMS.map((item) => {
        if (!info) return item;
        if (item.id === 'pagu-apbdes') return { ...item, ...paguFmt };
        if (item.id === 'proyek-fisik') {
            return { ...item, value: `${proyekAktif} proyek`, count: { to: proyekAktif, suffix: ' proyek' } };
        }
        return item;
    });

    return (
        <section aria-label="Informasi layanan dan anggaran desa" className="relative overflow-hidden border-b border-slate-200/80 bg-white py-8 sm:py-10">
            <InfoStripBackdrop />
            <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
                <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
                    <InfoStripConnector />
                    {daftar.map((item) => (
                        <InfoCard key={item.id} {...item} />
                    ))}
                </div>
            </div>
        </section>
    );
}
