// Kelas tombol bersama untuk form di dashboard warga.
const dasar = 'inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60';
export const tombolUtama = `${dasar} border-cta bg-cta text-white hover:border-cta-hover hover:bg-cta-hover`;
export const tombolSekunder = `${dasar} border-line bg-white text-navy hover:border-primary hover:bg-surface`;
