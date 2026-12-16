// Gaya tombol aksi berbasis ikon saja (tanpa teks) dengan warna latar lembut yang seragam.
// Pastikan setiap pemakaian selalu menyertakan `aria-label` dan `title` agar tetap jelas dan aksesibel.
const dasar =
    'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-offset-1 sm:h-8 sm:w-8';

export const aksiLihat = `${dasar} border-blue-200/80 bg-blue-50 text-blue-600 hover:border-blue-600 hover:bg-blue-600 hover:text-white focus-visible:ring-blue-500/30`;
export const aksiEdit = `${dasar} border-amber-200/80 bg-amber-50 text-amber-600 hover:border-amber-500 hover:bg-amber-500 hover:text-white focus-visible:ring-amber-500/30`;
export const aksiHapus = `${dasar} border-rose-200/80 bg-rose-50 text-rose-600 hover:border-rose-600 hover:bg-rose-600 hover:text-white focus-visible:ring-rose-500/30`;
export const aksiAudit = `${dasar} relative border-indigo-200/80 bg-indigo-50 text-indigo-600 hover:border-indigo-600 hover:bg-indigo-600 hover:text-white focus-visible:ring-indigo-500/30`;
