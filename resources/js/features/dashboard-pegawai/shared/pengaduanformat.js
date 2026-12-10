import { tanggalIndo } from './format';

export { tanggalIndo };

const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

// '2026-12-05T09:12' menjadi '5 Des 2026, 09.12'
export const waktuIndo = (iso) => {
    const [tgl, jam = ''] = iso.split('T');
    const [y, m, d] = tgl.split('-').map(Number);
    return `${d} ${BULAN[m - 1]} ${y}${jam ? `, ${jam.replace(':', '.')}` : ''}`;
};

// Menyamarkan data pribadi pelapor di layar: '3300000000000012' menjadi '3300••••••••••12'
export const samarkan = (teks = '', depan = 4, belakang = 2) =>
    teks.length <= depan + belakang ? teks : `${teks.slice(0, depan)}${'•'.repeat(teks.length - depan - belakang)}${teks.slice(-belakang)}`;

const dua = (n) => String(n).padStart(2, '0');
export const sekarangLokal = () => {
    const d = new Date();
    return `${d.getFullYear()}-${dua(d.getMonth() + 1)}-${dua(d.getDate())}T${dua(d.getHours())}:${dua(d.getMinutes())}`;
};
export const hariIni = () => sekarangLokal().slice(0, 10);