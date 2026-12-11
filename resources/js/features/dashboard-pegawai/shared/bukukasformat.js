// Format tampilan Buku Kas: rupiah, persen, tanggal. Dipakai semua komponen agar tidak mengulang kode.
export { tanggalIndo } from './format';

// Rp150.000.000 (tanpa spasi). Negatif: -Rp150.000.000
export const rupiah = (n = 0) => `${n < 0 ? '-' : ''}Rp${Math.abs(Math.round(n)).toLocaleString('id-ID')}`;

// Untuk sumbu grafik: Rp50 jt, Rp1,2 M
export const rupiahRingkas = (n = 0) => {
    const a = Math.abs(n);
    const f = (v) => v.toLocaleString('id-ID', { maximumFractionDigits: 1 });
    if (a >= 1e9) return `Rp${f(a / 1e9)} M`;
    if (a >= 1e6) return `Rp${f(a / 1e6)} jt`;
    if (a >= 1e3) return `Rp${f(a / 1e3)} rb`;
    return `Rp${a}`;
};

// Angka persen mentah (bisa >100). Aman untuk pembagi 0.
export const rasio = (bagian, total) => (total > 0 ? (bagian / total) * 100 : 0);

// "60%" / "62,5%"
export const persen = (bagian, total, desimal = 0) => `${rasio(bagian, total).toFixed(desimal).replace('.', ',')}%`;

export const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export const hariIni = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
export const waktuSekarang = () => `${hariIni()}T${String(new Date().getHours()).padStart(2, '0')}:${String(new Date().getMinutes()).padStart(2, '0')}`;
export const waktuIndo = (iso) =>
    new Date(iso).toLocaleString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).replace('.', ':');