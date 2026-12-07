import { ChevronLeft, ChevronRight } from 'lucide-react';

// Daftar nomor halaman dengan elipsis, contoh: 1 … 4 5 6 … 12
function nomorHalaman(sekarang, jumlah) {
    if (jumlah <= 7) return Array.from({ length: jumlah }, (_, i) => i + 1);
    const set = new Set([1, jumlah, sekarang - 1, sekarang, sekarang + 1]);
    const urut = [...set].filter((n) => n >= 1 && n <= jumlah).sort((a, b) => a - b);
    return urut.flatMap((n, i) => (i > 0 && n - urut[i - 1] > 1 ? [null, n] : [n]));
}

const tombol =
    'grid h-9 min-w-9 place-items-center rounded-lg border px-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-40';

// tengah: tombol nomor halaman ditaruh di tengah (info jumlah data tetap di kiri pada layar lebar,
// ditumpuk dan rata tengah di HP). Tanpa `tengah`, tampilannya sama seperti sebelumnya.
export default function Pagination({ halaman, jumlahHalaman, total, ukuran, onHalaman, tengah = false }) {
    if (total === 0) return null;
    const dari = (halaman - 1) * ukuran + 1;
    const sampai = Math.min(halaman * ukuran, total);

    return (
        <nav
            aria-label="Halaman data"
            className={`border-t border-line px-5 py-3.5 ${tengah ? 'grid justify-items-center gap-3 sm:grid-cols-[1fr_auto_1fr]' : 'flex flex-wrap items-center justify-between gap-3'}`}
        >
            <p className={`text-[13px] text-muted ${tengah ? 'text-center sm:justify-self-start sm:text-left' : ''}`}>
                Menampilkan <span className="font-semibold text-navy">{dari}–{sampai}</span> dari <span className="font-semibold text-navy">{total}</span>
            </p>
            <div className="flex items-center gap-1.5">
                <button type="button" onClick={() => onHalaman(halaman - 1)} disabled={halaman === 1} aria-label="Halaman sebelumnya" className={`${tombol} border-edge bg-white text-navy hover:border-primary`}>
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                {nomorHalaman(halaman, jumlahHalaman).map((n, i) =>
                    n === null ? (
                        <span key={`e${i}`} className="px-1 text-muted" aria-hidden="true">…</span>
                    ) : (
                        <button
                            key={n}
                            type="button"
                            onClick={() => onHalaman(n)}
                            aria-current={n === halaman ? 'page' : undefined}
                            aria-label={`Halaman ${n}`}
                            className={`${tombol} ${n === halaman ? 'border-cta bg-cta text-white' : 'border-edge bg-white text-navy hover:border-primary'}`}
                        >
                            {n}
                        </button>
                    ),
                )}
                <button type="button" onClick={() => onHalaman(halaman + 1)} disabled={halaman === jumlahHalaman} aria-label="Halaman berikutnya" className={`${tombol} border-edge bg-white text-navy hover:border-primary`}>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
            </div>
            {tengah && <span className="hidden sm:block" aria-hidden="true" />}
        </nav>
    );
}