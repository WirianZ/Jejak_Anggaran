import { inisial } from './konstanta';

// Kartu satu pejabat desa. `besar` dipakai untuk kepala desa.
export default function KartuOrang({ nama, jabatan, ket, besar = false }) {
    return (
        <div
            className={`flex items-center gap-3 rounded-xl border p-3.5 transition-colors ${
                besar
                    ? 'border-blue-200/80 bg-blue-50/70'
                    : 'border-slate-200/80 bg-slate-50/50 hover:bg-white'
            }`}
        >
            <span
                className={`grid shrink-0 place-items-center rounded-xl font-extrabold ${
                    besar
                        ? 'h-12 w-12 bg-blue-600 text-sm text-white shadow-xs'
                        : 'h-10 w-10 border border-blue-100 bg-white text-xs text-blue-600'
                }`}
            >
                {inisial(nama)}
            </span>
            <div className="min-w-0">
                <p className={`truncate font-bold text-slate-900 ${besar ? 'text-sm sm:text-[15px]' : 'text-[13px]'}`}>
                    {nama || '-'}
                </p>
                <p className={`truncate text-xs ${besar ? 'font-medium text-blue-700' : 'text-slate-500'}`}>
                    {jabatan}{ket && ` · ${ket}`}
                </p>
            </div>
        </div>
    );
}
