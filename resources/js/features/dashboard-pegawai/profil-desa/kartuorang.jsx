import { inisial } from './konstanta';

// Kartu satu pejabat desa. `besar` dipakai untuk kepala desa: latar navy dengan lencana emas.
export default function KartuOrang({ nama, jabatan, ket, besar = false }) {
    return (
        <div className={`flex items-center gap-3.5 rounded-2xl p-4 ${besar ? 'bg-navy text-white shadow-sm' : 'border border-[#F0E3C4] bg-white'}`}>
            <span className={`grid shrink-0 place-items-center rounded-2xl font-extrabold ${besar ? 'h-14 w-14 bg-[#D4A24C] text-lg text-navy' : 'h-11 w-11 bg-[#FEF3C7] text-sm text-[#92400E]'}`}>{inisial(nama)}</span>
            <div className="min-w-0">
                <p className={`truncate font-bold ${besar ? 'text-base' : 'text-navy'}`}>{nama || '-'}</p>
                <p className={`text-xs ${besar ? 'text-white/75' : 'text-muted'}`}>{jabatan}{ket && ` · ${ket}`}</p>
            </div>
        </div>
    );
}
