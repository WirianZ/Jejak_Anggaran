/* ------------------------------------------------------------------ *
 * Data dan konstanta untuk section surat di dashboard warga.
 * Data asli nanti dikirim server lewat props:
 *   props.auth.user -> { nama, nik, no_kk }
 *   props.surat     -> [{ kode, nama, keperluan, tanggal: 'YYYY-MM-DD', status }]
 * status: 'diajukan' | 'diverifikasi' | 'ttd' | 'terbit'
 * Selama belum ada, data contoh di bawah dipakai agar tampilan terlihat.
 * ------------------------------------------------------------------ */

export const PENGGUNA_CONTOH = { nama: 'Ahmad Fauzi', nik: '3300000000000001', no_kk: '3300000000000002' };

export const SURAT_CONTOH = [
    { kode: 'SKTM-2026-0142', nama: 'Surat Keterangan Tidak Mampu (SKTM)', keperluan: 'Pengajuan beasiswa anak', tanggal: '2026-11-28', status: 'ttd' },
    { kode: 'SKD-2026-0138', nama: 'Surat Keterangan Domisili', keperluan: 'Syarat pembukaan rekening bank', tanggal: '2026-11-25', status: 'diverifikasi' },
    { kode: 'SKU-2026-0127', nama: 'Surat Keterangan Usaha', keperluan: 'Pengajuan kredit usaha rakyat', tanggal: '2026-11-22', status: 'diajukan' },
    { kode: 'SP-2026-0111', nama: 'Surat Pengantar KTP-el', keperluan: 'Perpanjangan KTP', tanggal: '2026-11-10', status: 'terbit' },
    { kode: 'SKCK-2026-0098', nama: 'Surat Pengantar SKCK', keperluan: 'Melamar pekerjaan', tanggal: '2026-10-30', status: 'terbit' },
];

export const TAHAPAN = [
    { id: 'diajukan', label: 'Diajukan' },
    { id: 'diverifikasi', label: 'Diverifikasi' },
    { id: 'ttd', label: 'TTD Digital' },
    { id: 'terbit', label: 'Terbit' },
];

export const STATUS = {
    diajukan: { label: 'Diajukan', kelas: 'bg-amber-50 text-amber-700 ring-amber-200/80' },
    diverifikasi: { label: 'Diverifikasi', kelas: 'bg-blue-50 text-blue-700 ring-blue-200/80' },
    ttd: { label: 'Menunggu TTD Digital', kelas: 'bg-indigo-50 text-indigo-700 ring-indigo-200/80' },
    terbit: { label: 'Terbit', kelas: 'bg-emerald-50 text-emerald-700 ring-emerald-200/80' },
    perbaikan: { label: 'Perlu Perbaikan', kelas: 'bg-orange-50 text-orange-700 ring-orange-200/80' },
    ditolak: { label: 'Ditolak', kelas: 'bg-rose-50 text-rose-700 ring-rose-200/80' },
};

export const tanggalIndo = (iso) =>
    new Date(`${iso}T00:00:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

// Tanggal ringkas dua baris untuk di bawah ikon surat: ['28 Nov', '2026'].
export const tanggalRingkas = (iso) => {
    const d = new Date(`${iso}T00:00:00`);
    return [d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }), String(d.getFullYear())];
};