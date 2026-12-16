import Svg from '../../../components/ui/icon';
import { TAHAPAN } from './suratdata';

// Garis tahapan ringkas: Diajukan > Diverifikasi > TTD Digital > Terbit.
export default function SuratStepper({ status }) {
    const indeks = TAHAPAN.findIndex((t) => t.id === status);
    const selesaiSemua = status === 'terbit';

    return (
        <ol className="grid grid-cols-4" aria-label="Tahapan proses surat">
            {TAHAPAN.map((t, i) => {
                const selesai = i < indeks || (selesaiSemua && i === indeks);
                const sekarang = i === indeks && !selesaiSemua;
                const warnaGaris = i <= indeks ? (selesaiSemua ? 'bg-emerald-500' : 'bg-blue-600') : 'bg-slate-200';
                const warnaTitik = selesai
                    ? selesaiSemua
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-blue-600 bg-blue-600 text-white'
                    : sekarang
                    ? 'border-blue-600 bg-white text-blue-600 ring-4 ring-blue-100'
                    : 'border-slate-300 bg-white text-slate-400';

                return (
                    <li key={t.id} aria-current={sekarang ? 'step' : undefined} className="relative flex flex-col items-center text-center">
                        {i > 0 && <span aria-hidden="true" className={`absolute right-1/2 top-[9px] h-0.5 w-full ${warnaGaris}`} />}
                        <span className={`relative z-10 grid h-5 w-5 place-items-center rounded-full border-2 text-[9px] font-bold tabular-nums ${warnaTitik}`}>
                            {selesai ? <Svg className="h-2.5 w-2.5"><path d="M5 12.5l4.5 4.5L19 7.5" strokeWidth="3.5" /></Svg> : i + 1}
                        </span>
                        <span className={`mt-1.5 px-0.5 text-[9.5px] leading-tight break-words sm:text-[10.5px] ${selesai || sekarang ? 'font-semibold text-slate-800' : 'text-slate-400'}`}>{t.label}</span>
                    </li>
                );
            })}
        </ol>
    );
}