// Kelas tombol bersama untuk form di dashboard warga.
const dasar = 'inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold shadow-xs transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:h-10 sm:px-5';
export const tombolUtama = `${dasar} border-blue-600 bg-blue-600 text-white hover:border-blue-700 hover:bg-blue-700`;
export const tombolSekunder = `${dasar} border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900`;
