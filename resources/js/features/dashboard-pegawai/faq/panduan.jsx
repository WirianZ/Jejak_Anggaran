import { Info } from 'lucide-react';

const butir = [
    ['Utamakan bahasa warga', 'Gunakan pertanyaan singkat dan hindari istilah teknis yang tidak dijelaskan.'],
    ['Periksa urutan tampil', 'Letakkan pertanyaan terpenting terlebih dahulu agar mudah ditemukan warga.'],
];

export default function Panduan() {
    return (
        <aside className="space-y-3 rounded-2xl border border-blue-100 bg-blue-50/50 p-4 sm:p-5 lg:sticky lg:top-24">
            <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Info className="h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
                Panduan publikasi
            </h2>
            <div className="space-y-2.5 border-t border-blue-100 pt-3">
                {butir.map(([j, k]) => (
                    <div key={j}>
                        <p className="text-xs font-bold text-slate-800">{j}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{k}</p>
                    </div>
                ))}
            </div>
        </aside>
    );
}
