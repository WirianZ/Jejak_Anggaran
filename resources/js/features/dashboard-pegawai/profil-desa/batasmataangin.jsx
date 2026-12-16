import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';
import { kolomProfil } from './baris';

const Arah = ({ arah, label, ikon: Ikon, data, setData, edit, kelas }) => (
    <div className={`rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2.5 text-center ${kelas}`}>
        <p className="flex items-center justify-center gap-1 text-[10.5px] font-bold uppercase tracking-wider text-blue-700">
            <Ikon className="h-3 w-3 shrink-0 text-blue-600" aria-hidden="true" />
            {label}
        </p>
        {edit ? (
            <input
                aria-label={`Batas ${label}`}
                className={`${kolomProfil} mt-1.5 !h-8 text-center text-xs`}
                value={data.batas[arah]}
                onChange={(e) => setData('batas', { ...data.batas, [arah]: e.target.value })}
            />
        ) : (
            <p className="mt-1 truncate text-xs font-bold text-slate-900 sm:text-[13px]">{data.batas[arah] || '-'}</p>
        )}
    </div>
);

// Mode lihat: pusat berupa mawar angin bernama desa. Mode edit: kolom isian yang sama seperti sebelumnya.
export default function BatasMataAngin(props) {
    return (
        <div className="mx-auto grid max-w-xl grid-cols-3 items-center gap-2.5 sm:gap-3">
            <Arah arah="utara" label="Utara" ikon={ArrowUp} kelas="col-start-2" {...props} />
            <Arah arah="barat" label="Barat" ikon={ArrowLeft} kelas="col-start-1 row-start-2" {...props} />
            <div className="relative col-start-2 row-start-2 grid aspect-square place-items-center">
                <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full text-blue-500" aria-hidden="true">
                    <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 3" />
                    <polygon points="50,2 56,44 98,50 56,56 50,98 44,56 2,50 44,44" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" strokeLinejoin="round" />
                </svg>
                <span className="relative grid h-[58%] w-[58%] place-items-center rounded-full bg-blue-600 px-1.5 text-center text-[10px] font-bold leading-tight text-white shadow-sm ring-4 ring-white sm:text-xs">
                    {props.data.nama}
                </span>
            </div>
            <Arah arah="timur" label="Timur" ikon={ArrowRight} kelas="col-start-3 row-start-2" {...props} />
            <Arah arah="selatan" label="Selatan" ikon={ArrowDown} kelas="col-start-2 row-start-3" {...props} />
        </div>
    );
}
