import { inisial } from './konstanta';

export default function KartuOrang({ nama, jabatan, ket, besar = false }) {
    return (
        <div className={`flex items-center gap-3 rounded-2xl border border-line bg-white p-4 ${besar ? 'sm:col-span-2' : ''}`}>
            <span className={`grid shrink-0 place-items-center rounded-full bg-soft font-bold text-primary-dark ${besar ? 'h-14 w-14 text-lg' : 'h-11 w-11 text-sm'}`}>{inisial(nama)}</span>
            <div className="min-w-0">
                <p className="truncate font-bold text-navy">{nama || '-'}</p>
                <p className="text-xs text-muted">{jabatan}{ket && ` · ${ket}`}</p>
            </div>
        </div>
    );
}