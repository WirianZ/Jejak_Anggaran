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
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-600"><CheckCircle2 className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" /></span>
            <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900">{judul}</h3>
            <p className="mx-auto mt-1.5 max-w-sm text-xs leading-relaxed text-slate-500">{pesan}</p>
            {kode && (
                <div className="mx-auto mt-4 flex w-full max-w-xs flex-col items-stretch gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{labelKode}</p>
                        <p className="break-all font-mono text-sm font-bold text-blue-600">{kode}</p>
                    </div>
                    <button type="button" onClick={salin} className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/40 sm:h-8 sm:px-2.5">
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />{disalin ? 'Tersalin' : 'Salin'}
                    </button>
                </div>
            )}
            <button type="button" onClick={onTutup} className={`${tombolUtama} mt-6 w-full`}>Tutup</button>
        </div>
    );
}
