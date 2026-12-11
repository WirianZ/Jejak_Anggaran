// "3578••••••••0001": empat digit awal dan akhir saja, supaya NIK tidak terbaca sekilas dari layar.
export const maskNik = (nik) => {
    if (!nik) return '-';
    const s = String(nik);
    return s.length <= 8 ? s : `${s.slice(0, 4)}${'•'.repeat(s.length - 8)}${s.slice(-4)}`;
};

export const tanggalSingkat = (iso) =>
    iso ? new Date(`${iso}T00:00:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '-';

export const tanggalPanjang = (iso) =>
    iso ? new Date(`${iso}T00:00:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '-';

export const nilai = (v) => (v === null || v === undefined || v === '' ? '-' : v);

// 96.4 -> "96,4"
export const persenTeks = (bagian, total) => {
    if (!total) return '0';
    return (Math.round((bagian / total) * 1000) / 10).toLocaleString('id-ID');
};
export const persenAngka = (bagian, total) => (total ? Math.min(100, (bagian / total) * 100) : 0);
