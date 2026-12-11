import { CheckCircle2, Copy } from 'lucide-react';
import { useState } from 'react';
import { tombolUtama } from './tombol';

// Layar sukses di dalam pop-up. kode = nomor yang ditampilkan agar warga bisa melacak.
export default function Berhasil({ judul, pesan, labelKode, kode, onTutup }) {
    const [disalin, setDisalin] = useState(false);
    const salin = async () => {
        try {
            await navigator.clipboard.writeText(kode);
            setDisalin(true);
            setTimeout(() => setDisalin(false), 1800);
        } catch {
            /* clipboard ditolak: kode tetap tampil dan bisa disalin manual */
        }
    };
    return (
        <div className="py-2 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-soft text-primary-dark"><CheckCircle2 className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" /></span>
            <h3 className="mt-4 text-lg font-bold tracking-[-0.01em] text-navy">{judul}</h3>
            <p className="mx-auto mt-1.5 max-w-sm text-[13px] leading-relaxed text-body">{pesan}</p>
            {kode && (
                <div className="mx-auto mt-4 flex max-w-xs items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-2.5 text-left">
                    <div className="min-w-0"><p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-muted">{labelKode}</p><p className="font-mono text-sm font-bold text-cta">{kode}</p></div>
                    <button type="button" onClick={salin} className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-line bg-white px-2.5 text-xs font-semibold text-navy hover:border-primary focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary">
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />{disalin ? 'Tersalin' : 'Salin'}
                    </button>
                </div>
            )}
            <button type="button" onClick={onTutup} className={`${tombolUtama} mt-6 w-full`}>Tutup</button>
        </div>
    );
}
