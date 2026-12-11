// Gaya dan alamat bersama untuk halaman Meja Kerja Surat.
export const URL_MEJA = '/dashboard/pegawai/manajemen-surat';
export const URL_MASTER = '/dashboard/pegawai/master-jenis-surat';

const dasar =
    'inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border px-5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60';

export const tombolBiru = `${dasar} border-cta bg-cta text-white hover:border-cta-hover hover:bg-cta-hover focus-visible:ring-primary`;
export const tombolPutih = `${dasar} border-edge bg-white text-navy hover:border-primary hover:bg-surface focus-visible:ring-primary`;
export const tombolMerah = `${dasar} border-[#C92A44] bg-white text-[#C92A44] hover:bg-[#FDF3F4] focus-visible:ring-[#C92A44]`;
export const tombolMerahIsi = `${dasar} border-[#C92A44] bg-[#C92A44] text-white hover:bg-[#A8203A] focus-visible:ring-[#C92A44]`;

// Tombol kecil untuk baris tabel dan daftar.
export const tombolKecil =
    'inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-edge bg-white px-3 text-[13px] font-semibold text-navy transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary';

export const kolomTanggal =
    'h-10 min-w-0 flex-1 rounded-xl border border-edge bg-white px-3 text-sm text-navy transition-colors hover:border-primary focus:border-primary-dark focus:outline-none focus:ring-[3px] focus:ring-primary/30 disabled:cursor-not-allowed disabled:bg-surface disabled:text-muted disabled:hover:border-edge';
