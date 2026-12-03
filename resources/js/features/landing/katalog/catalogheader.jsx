export default function CatalogHeader() {
    return (
        <header className="mx-auto flex max-w-xl flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D5E5F4] bg-soft px-3 py-1.5">
                <span className="h-[6px] w-[6px] rounded-full bg-primary-dark" aria-hidden="true" />
                <span className="text-[11px] font-bold tracking-[0.08em] text-navy">LAYANAN DIGITAL DESA</span>
            </div>

            <h2
                id="e-catalog-title"
                className="mt-3 text-balance text-[clamp(20px,2.3vw,28px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-navy"
            >
                Katalog Pelayanan <span className="text-primary-dark">E-Surat Mandiri</span>
            </h2>

            <p className="mt-2 max-w-md text-[13px] leading-[1.6] text-body">
                Pilih jenis surat yang Anda butuhkan, lalu ajukan langsung dari rumah
                tanpa antre di kantor desa. Proses lebih cepat, biaya jelas, dan
                statusnya bisa dilacak kapan saja.
            </p>
        </header>
    );
}