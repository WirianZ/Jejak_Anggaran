import { hariIni, sekarangLokal, tanggalIndo, waktuIndo } from '../shared/pengaduanformat';

export { hariIni, sekarangLokal, tanggalIndo, waktuIndo };

const FORMAT_RUPIAH = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });

// 150000000 menjadi 'Rp 150.000.000'
export const rupiah = (n = 0) => FORMAT_RUPIAH.format(Number(n) || 0).replace(/\s/g, ' ');

// 1250000000 menjadi 'Rp 1,25 M', 150000000 menjadi 'Rp 150 jt'. Untuk kartu statistik yang sempit.
export const rupiahRingkas = (n = 0) => {
    const x = Number(n) || 0;
    const f = (v) => v.toLocaleString('id-ID', { maximumFractionDigits: 2 });
    if (x >= 1e9) return `Rp ${f(x / 1e9)} M`;
    if (x >= 1e6) return `Rp ${f(x / 1e6)} jt`;
    return rupiah(x);
};

// '150000000' menjadi '150.000.000' untuk kolom input uang.
export const ribuan = (teks = '') => {
    const angka = String(teks).replace(/\D/g, '').replace(/^0+(?=\d)/, '');
    return angka.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
};
export const angkaDari = (teks = '') => Number(String(teks).replace(/\D/g, '')) || 0;

export const persen = (bagian, total) => (total > 0 ? Math.min(100, Math.round((bagian / total) * 100)) : 0);

// Nama pelapor disamarkan di layar pegawai: 'Budi Santoso' menjadi 'B•• S•••••••'.
export const samarkanNama = (nama = '') =>
    nama.trim().split(/\s+/).map((k) => `${k.charAt(0)}•••`).join(' ');

export const ukuranFile = (byte = 0) => (byte >= 1048576 ? `${(byte / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(byte / 1024))} KB`);

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Gambar contoh berupa SVG, supaya data dummy tidak bergantung pada file atau internet.
export const gambarContoh = (label = '', a = '#BFDBFE', b = '#EAF3FA') => {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 400'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient></defs><rect width='640' height='400' fill='url(#g)'/><g fill='none' stroke='#2563EB' stroke-opacity='.35' stroke-width='6' stroke-linejoin='round' stroke-linecap='round'><path d='M170 290h300M210 290v-70l110-60 110 60v70M285 290v-50h70v50'/></g><text x='320' y='350' text-anchor='middle' font-family='sans-serif' font-size='22' fill='#18324B' fill-opacity='.7'>${esc(label)}</text></svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

let urut = 0;
export const idBaru = (awalan = 'x') => `${awalan}${Date.now().toString(36)}${urut++}`;
