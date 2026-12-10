import { Baby, FileText, HandCoins, HeartHandshake, House, ShieldCheck, Store } from 'lucide-react';

// Warna tiap "map" surat. Nama kelas ditulis utuh supaya terbaca oleh Tailwind.
const buatNada = (w) => w;
export const NADA = [
    buatNada({ tab: 'border-sky-300 bg-sky-200 text-sky-900', badan: 'border-sky-200 bg-sky-50', garis: 'border-sky-200', bar: 'bg-sky-500', tinta: 'text-sky-700' }),
    buatNada({ tab: 'border-indigo-300 bg-indigo-200 text-indigo-900', badan: 'border-indigo-200 bg-indigo-50', garis: 'border-indigo-200', bar: 'bg-indigo-500', tinta: 'text-indigo-700' }),
    buatNada({ tab: 'border-teal-300 bg-teal-200 text-teal-900', badan: 'border-teal-200 bg-teal-50', garis: 'border-teal-200', bar: 'bg-teal-500', tinta: 'text-teal-700' }),
    buatNada({ tab: 'border-amber-300 bg-amber-200 text-amber-900', badan: 'border-amber-200 bg-amber-50', garis: 'border-amber-200', bar: 'bg-amber-500', tinta: 'text-amber-700' }),
    buatNada({ tab: 'border-rose-300 bg-rose-200 text-rose-900', badan: 'border-rose-200 bg-rose-50', garis: 'border-rose-200', bar: 'bg-rose-500', tinta: 'text-rose-700' }),
    buatNada({ tab: 'border-violet-300 bg-violet-200 text-violet-900', badan: 'border-violet-200 bg-violet-50', garis: 'border-violet-200', bar: 'bg-violet-500', tinta: 'text-violet-700' }),
];

// Jenis surat nonaktif: map kelabu dengan garis putus-putus.
export const NADA_MATI = buatNada({
    tab: 'border-slate-300 bg-slate-200 text-slate-600',
    badan: 'border-slate-300 bg-slate-100',
    garis: 'border-slate-300',
    bar: 'bg-slate-400',
    tinta: 'text-slate-500',
});

// Warna menetap per jenis (berdasarkan id), jadi tidak berganti saat daftar disaring.
export const nadaUntuk = (id, aktif = true) => (aktif ? NADA[Math.abs(Number(id) || 0) % NADA.length] : NADA_MATI);

const PETA_IKON = [
    [/nikah|kawin/, HeartHandshake],
    [/domisili|tinggal/, House],
    [/usaha|dagang/, Store],
    [/tidak mampu|sktm|miskin/, HandCoins],
    [/lahir/, Baby],
    [/skck|kelakuan|polisi/, ShieldCheck],
];

// Ikon dipilih dari nama surat; jenis baru yang belum dikenal memakai ikon dokumen.
export const ikonSurat = (nama = '') => {
    const n = nama.toLowerCase();
    return PETA_IKON.find(([pola]) => pola.test(n))?.[1] ?? FileText;
};

// "Surat Keterangan Domisili" menjadi "Domisili" (untuk legenda yang sempit).
export const namaPendek = (nama = '') => nama.replace(/^surat\s+(keterangan|pengantar)\s+/i, '') || nama;
