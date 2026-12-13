import CashbookTable from './cashtable';
import { cashbookEntries } from './cashdata';
import { usePage } from '@inertiajs/react';

export default function CashbookPanel() {
    const entries = usePage().props.transparansi?.cashbook ?? cashbookEntries;
    return (
        <div>
            {/* Headline + penjelasan singkat */}
            <div className="mb-3 max-w-2xl">
                <h3 className="text-[clamp(18px,1.9vw,22px)] font-extrabold leading-[1.15] tracking-[-0.02em] text-navy">
                    Buku Kas <span className="text-primary-dark">Desa</span>
                </h3>
                <p className="mt-1 text-[13px] leading-snug text-body">
                    Catatan pengeluaran kas desa yang diurutkan dari transaksi terbaru, lengkap dengan
                    nomor bukti atau SPM, penerima dana, nominal, dan status pencairannya.
                </p>
            </div>

            <CashbookTable entries={entries} />
        </div>
    );
}
