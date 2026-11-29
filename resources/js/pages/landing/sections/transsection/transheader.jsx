import { Download, FileText } from 'lucide-react';

const btnPrimary =
    'inline-flex h-9 items-center justify-center gap-2 rounded-xl border border-cta bg-cta px-4 text-[13px] font-semibold text-white transition-colors hover:border-cta-hover hover:bg-cta-hover focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2';

const btnSecondary =
    'inline-flex h-9 items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 text-[13px] font-semibold text-navy transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2';

export default function TransparencyHeader({ year, termin, apbdesPdfUrl, terminPdfUrl }) {
    return (
        <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            {/* Kiri: headline + penjelasan */}
            <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D5E5F4] bg-soft px-3 py-1.5">
                    <span className="h-[6px] w-[6px] rounded-full bg-primary-dark" aria-hidden="true" />
                    <span className="text-[11px] font-bold tracking-[0.08em] text-navy">TRANSPARANSI DANA DESA</span>
                </div>

                <h2
                    id="transparansi-title"
                    className="mt-3 text-balance text-[clamp(20px,2.3vw,28px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-navy"
                >
                    Anggaran Desa yang <span className="text-primary-dark">Terbuka</span> untuk Semua Warga
                </h2>

                <p className="mt-2 max-w-xl text-[13px] leading-[1.6] text-body">
                    Pantau total pendapatan, realisasi belanja, dan sisa kas desa secara berkala.
                    Setiap rupiah dilaporkan per bidang, sehingga warga dapat melihat langsung
                    ke mana dana desa digunakan.
                </p>
            </div>

            {/* Kanan: tombol unduh, sejajar dengan penjelasan */}
            <div className="flex flex-wrap gap-2.5 lg:shrink-0 lg:justify-end">
                <a href={apbdesPdfUrl} download className={btnPrimary}>
                    <Download className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                    Unduh PDF APBDes
                </a>
                <a href={terminPdfUrl} download className={btnSecondary}>
                    <FileText className="h-3.5 w-3.5 text-primary-dark" strokeWidth={2} aria-hidden="true" />
                    T.A {year} {termin}
                </a>
            </div>
        </header>
    );
}
