export default function CatalogHeader() {
    return (
        <header className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5">
                <span className="h-[6px] w-[6px] rounded-full bg-blue-600" aria-hidden="true" />
                <span className="text-[11px] font-bold tracking-[0.06em] text-blue-800">LAYANAN DIGITAL DESA</span>
            </div>

            <h2
                id="e-catalog-title"
                className="mt-4 text-balance text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
            >
                Katalog Pelayanan <span className="text-blue-600">E-Surat Mandiri</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Pilih jenis surat yang Anda butuhkan, lalu ajukan langsung dari rumah
                tanpa antre di kantor desa. Proses lebih cepat, biaya jelas, dan
                statusnya bisa dilacak kapan saja.
            </p>
        </header>
    );
}