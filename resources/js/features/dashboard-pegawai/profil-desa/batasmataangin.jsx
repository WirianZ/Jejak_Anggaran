import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';
import { kolomProfil } from './baris';

const Arah = ({ arah, label, ikon: Ikon, data, setData, edit, kelas }) => (
    <div className={`rounded-2xl border border-[#F0E3C4] bg-[#FFFCF5] px-3 py-2.5 text-center ${kelas}`}>
        <p className="flex items-center justify-center gap-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#92400E]"><Ikon className="h-3 w-3" aria-hidden="true" />{label}</p>
        {edit
            ? <input aria-label={`Batas ${label}`} className={`${kolomProfil} mt-1 !h-8 text-center`} value={data.batas[arah]} onChange={(e) => setData('batas', { ...data.batas, [arah]: e.target.value })} />
            : <p className="mt-0.5 text-sm font-bold text-navy">{data.batas[arah] || '-'}</p>}
    </div>
);

// Mode lihat: pusat berupa mawar angin bernama desa. Mode edit: kolom isian yang sama seperti sebelumnya.
export default function BatasMataAngin(props) {
    return (
        <div className="mx-auto grid max-w-xl grid-cols-3 items-center gap-3">
            <Arah arah="utara" label="Utara" ikon={ArrowUp} kelas="col-start-2" {...props} />
            <Arah arah="barat" label="Barat" ikon={ArrowLeft} kelas="col-start-1 row-start-2" {...props} />
            <div className="relative col-start-2 row-start-2 grid aspect-square place-items-center">
                <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full text-[#D4A24C]" aria-hidden="true">
                    <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
                    <polygon points="50,2 56,44 98,50 56,56 50,98 44,56 2,50 44,44" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
                </svg>
                <span className="relative grid h-[58%] w-[58%] place-items-center rounded-full bg-navy px-1 text-center text-[11px] font-bold leading-tight text-white shadow-md ring-4 ring-white sm:text-xs">{props.data.nama}</span>
            </div>
            <Arah arah="timur" label="Timur" ikon={ArrowRight} kelas="col-start-3 row-start-2" {...props} />
            <Arah arah="selatan" label="Selatan" ikon={ArrowDown} kelas="col-start-2 row-start-3" {...props} />
        </div>
    );
}
