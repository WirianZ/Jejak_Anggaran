export const tanggalIndo = (iso) =>
    new Date(`${iso}T00:00:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

export const tanggalHariIni = () =>
    new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

export const sapaan = (jam = new Date().getHours()) =>
    jam < 11 ? 'Selamat pagi' : jam < 15 ? 'Selamat siang' : jam < 18 ? 'Selamat sore' : 'Selamat malam';

// "Ahmad Fauzi Rahman" menjadi "AF"
export const ambilInisial = (nama = '') =>
    nama.trim().split(/\s+/).slice(0, 2).map((k) => k.charAt(0).toUpperCase()).join('') || '?';
