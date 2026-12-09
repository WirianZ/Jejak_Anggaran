import { Eye, EyeOff } from 'lucide-react';

// Warna sama dengan lencana Aktif / Nonaktif di Master Jenis Surat.
export default function StatusFaq({ tampil }) {
    const kelas = tampil ? 'bg-[#DCFCE7] text-[#166534] ring-[#BBF7D0]' : 'bg-surface text-body ring-line';
    const Ikon = tampil ? Eye : EyeOff;
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${kelas}`}>
            <Ikon className="h-3.5 w-3.5" aria-hidden="true" />{tampil ? 'Tampil' : 'Sembunyi'}
        </span>
    );
}