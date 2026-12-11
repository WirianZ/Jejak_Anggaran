import Svg from '../../../components/ui/icon';
import { TAHAPAN } from './suratdata';

// Garis tahapan ringkas: Diajukan > Diverifikasi > TTD Digital > Terbit.
export default function SuratStepper({ status }) {
    const indeks = TAHAPAN.findIndex((t) => t.id === status);

    return (
        <ol className="grid grid-cols-4" aria-label="Tahapan proses surat">
            {TAHAPAN.map((t, i) => {
                const selesai = i < indeks || (status === 'terbit' && i === indeks);
                const sekarang = i === indeks && status !== 'terbit';
                return (
                    <li key={t.id} aria-current={sekarang ? 'step' : undefined} className="relative flex flex-col items-center text-center">
                        {i > 0 && <span aria-hidden="true" className={`absolute right-1/2 top-[9px] h-0.5 w-full ${i <= indeks ? 'bg-cta' : 'bg-[#E2E8F0]'}`} />}
                        <span className={`relative z-10 grid h-5 w-5 place-items-center rounded-full border-2 text-[9px] font-bold ${selesai ? 'border-cta bg-cta text-white' : sekarang ? 'border-cta bg-white text-cta ring-4 ring-cta/15' : 'border-[#CBD5E1] bg-white text-[#94A3B8]'}`}>
                            {selesai ? <Svg className="h-2.5 w-2.5"><path d="M5 12.5l4.5 4.5L19 7.5" strokeWidth="3.5" /></Svg> : i + 1}
                        </span>
                        <span className={`mt-1 text-[10.5px] leading-tight ${selesai || sekarang ? 'font-semibold text-navy' : 'text-muted'}`}>{t.label}</span>
                    </li>
                );
            })}
        </ol>
    );
}