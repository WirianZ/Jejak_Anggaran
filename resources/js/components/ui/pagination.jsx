import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

// Daftar nomor halaman dengan elipsis, contoh: 1 … 4 5 6 … 12
function nomorHalaman(sekarang, jumlah) {
    if (jumlah <= 7) return Array.from({ length: jumlah }, (_, i) => i + 1);
    const set = new Set([1, jumlah, sekarang - 1, sekarang, sekarang + 1]);
    const urut = [...set].filter((n) => n >= 1 && n <= jumlah).sort((a, b) => a - b);
    return urut.flatMap((n, i) => (i > 0 && n - urut[i - 1] > 1 ? [null, n] : [n]));
}

const tombolDasar =
    'grid h-9 min-w-9 place-items-center rounded-lg px-2 text-xs font-semibold tabular-nums transition-all duration-150 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30 disabled:cursor-not-allowed disabled:text-slate-300 disabled:hover:bg-transparent sm:h-8 sm:min-w-8 sm:text-[13px]';

// Komponen pagination tunggal dan modern untuk seluruh aplikasi.
// Props opsional:
//   tengah     : menaruh navigasi nomor di tengah (untuk kartu/tabel lebar)
//   standalone : dipakai di dalam kartu terpisah (tanpa garis border-t di atas)
//   satuan     : teks satuan setelah total, mis. "pengguna", "pengajuan", "dusun"
//   opsiUkuran : array angka pilihan baris per halaman, mis. [5, 10]
//   onUkuran   : callback saat jumlah baris per halaman diubah
export default function Pagination({
    halaman,
    jumlahHalaman,
    total,
    ukuran,
    onHalaman,
    tengah = false,
    standalone = false,
    satuan = '',
    opsiUkuran = null,
    onUkuran = null,
}) {
    if (total === 0) return null;
    const dari = (halaman - 1) * ukuran + 1;
    const sampai = Math.min(halaman * ukuran, total);

    const navigasi = (
        <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-xl border border-slate-200/80 bg-white p-1 shadow-2xs">
            <button
                type="button"
                onClick={() => onHalaman(halaman - 1)}
                disabled={halaman <= 1}
                aria-label="Halaman sebelumnya"
                className={`${tombolDasar} text-slate-500 hover:bg-slate-100 hover:text-slate-900`}
            >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            {nomorHalaman(halaman, jumlahHalaman).map((n, i) =>
                n === null ? (
                    <span key={`e${i}`} className="select-none px-1.5 text-xs font-semibold text-slate-400" aria-hidden="true">
                        …
                    </span>
                ) : (
                    <button
                        key={n}
                        type="button"
                        onClick={() => onHalaman(n)}
                        aria-current={n === halaman ? 'page' : undefined}
                        aria-label={`Halaman ${n}`}
                        className={`${tombolDasar} ${
                            n === halaman
                                ? 'bg-blue-600 font-bold text-white shadow-xs shadow-blue-600/25'
                                : 'font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                    >
                        {n}
                    </button>
                ),
            )}

            <button
                type="button"
                onClick={() => onHalaman(halaman + 1)}
                disabled={halaman >= jumlahHalaman}
                aria-label="Halaman berikutnya"
                className={`${tombolDasar} text-slate-500 hover:bg-slate-100 hover:text-slate-900`}
            >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
        </div>
    );

    return (
        <nav
            aria-label="Halaman data"
            className={`px-4 py-3.5 sm:px-6 ${standalone ? 'bg-white' : 'rounded-b-2xl border-t border-slate-100 bg-slate-50/50'} ${
                tengah
                    ? 'grid justify-items-center gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center'
                    : 'flex flex-col items-center justify-between gap-3 sm:flex-row'
            }`}
        >
            <div className={`flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs text-slate-500 sm:justify-start sm:text-[13px] ${tengah ? 'sm:justify-self-start' : ''}`}>
                <p>
                    Menampilkan{' '}
                    <span className="font-semibold text-slate-900 tabular-nums">
                        {dari}–{sampai}
                    </span>{' '}
                    dari{' '}
                    <span className="font-semibold text-slate-900 tabular-nums">
                        {total.toLocaleString('id-ID')}
                    </span>
                    {satuan ? ` ${satuan}` : ''}
                </p>

                {Array.isArray(opsiUkuran) && opsiUkuran.length > 0 && onUkuran && (
                    <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                        <span className="hidden min-[400px]:inline">Baris:</span>
                        <span className="relative inline-flex">
                            <select
                                value={ukuran}
                                onChange={(e) => onUkuran(Number(e.target.value))}
                                aria-label="Baris per halaman"
                                className="h-8 appearance-none rounded-lg border border-slate-200 bg-white pl-2.5 pr-7 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                            >
                                {opsiUkuran.map((o) => (
                                    <option key={o} value={o}>{o}</option>
                                ))}
                            </select>
                            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                        </span>
                    </label>
                )}
            </div>

            {navigasi}

            {tengah && <span className="hidden sm:block" aria-hidden="true" />}
        </nav>
    );
}
