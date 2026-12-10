// Alamat halaman Proyek Fisik & Audit. Harus sama dengan route di routes/web.php.
export const URL_PROYEK = '/dashboard/pegawai/proyek-audit';
export const URL_TAMBAH = `${URL_PROYEK}/tambah`;
export const urlDetail = (id, tab) => `${URL_PROYEK}/${id}${tab ? `?tab=${tab}` : ''}`;
export const urlUbah = (id) => `${URL_PROYEK}/${id}/ubah`;
