import { Info } from 'lucide-react';

const butir = [
    ['Utamakan bahasa warga', 'Gunakan pertanyaan singkat dan hindari istilah teknis yang tidak dijelaskan.'],
    ['Periksa urutan tampil', 'Letakkan pertanyaan terpenting terlebih dahulu agar mudah ditemukan warga.'],
];

export default function Panduan() {
    return (
        <aside className="space-y-3 rounded-2xl border border-line bg-soft/60 p-5">
            <h2 className="flex items-center gap-2 font-bold text-navy"><Info className="h-4 w-4 text-primary-dark" aria-hidden="true" />Panduan publikasi</h2>
            {butir.map(([j, k]) => (
                <div key={j}><p className="text-sm font-bold text-navy">{j}</p><p className="text-[13px] text-muted">{k}</p></div>
            ))}
        </aside>
    );
}