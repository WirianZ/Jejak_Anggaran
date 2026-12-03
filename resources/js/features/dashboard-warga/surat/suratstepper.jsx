import Svg from '../../../components/ui/icon';
import { TAHAPAN } from './suratdata';

// Garis tahapan proses surat: Diajukan > Diverifikasi > TTD Digital > Terbit.
export default function SuratStepper({ status }) {
    const indeks = TAHAPAN.findIndex((t) => t.id === status);

    return (
        <ol className="mt-4 grid grid-cols-4 border-t border-[#E2E8F0] pt-4" aria-label="Tahapan proses surat">
            {TAHAPAN.map((t, i) => {
                const selesai = i < indeks || (status === 'terbit' && i === indeks);
                const sekarang = i === indeks && status !== 'terbit';
                return (
                    <li key={t.id} aria-current={sekarang ? 'step' : undefined} className="relative flex flex-col items-center text-center">
                        {i > 0 && (
                            <span aria-hidden="true" className={`absolute right-1/2 top-[11px] h-0.5 w-full ${i <= indeks ? 'bg-cta' : 'bg-[#E2E8F0]'}`} />
                        )}
                        <span
                            className={`relative z-10 grid h-6 w-6 place-items-center rounded-full border-2 text-[10px] font-bold ${
                                selesai
                                    ? 'border-cta bg-cta text-white'
                                    : sekarang
                                      ? 'border-cta bg-white text-cta ring-4 ring-cta/15'
                                      : 'border-[#CBD5E1] bg-white text-[#94A3B8]'
                            }`}
                        >
                            {selesai ? <Svg className="h-3 w-3"><path d="M5 12.5l4.5 4.5L19 7.5" strokeWidth="3" /></Svg> : i + 1}
                        </span>
                        <span className={`mt-1.5 text-[11px] leading-tight sm:text-xs ${selesai || sekarang ? 'font-semibold text-navy' : 'text-muted'}`}>{t.label}</span>
                    </li>
                );
            })}
        </ol>
    );
}