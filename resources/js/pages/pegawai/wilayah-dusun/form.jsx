import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import { kartu, biru, putih, Bagian } from '../../../features/dashboard-pegawai/jenis-surat/bagian';
import { URL_DUSUN } from '../../../features/dashboard-pegawai/wilayah-dusun/konstanta';
import LatarPeta from '../../../features/dashboard-pegawai/wilayah-dusun/latarpeta';
import Field, { kolom } from '../../../features/dashboard-pegawai/wilayah-dusun/field';

export default function FormDusun({ dusun }) {
    const { data, setData, post, put, processing, errors } = useForm({
        nama: dusun?.nama ?? '', alamat: dusun?.alamat ?? '', deskripsi: dusun?.deskripsi ?? '',
        kepala_nama: dusun?.kepala?.nama ?? '', kepala_nik: '', kepala_telepon: '',
        rt: dusun?.rt ?? 0, rw: dusun?.rw ?? 0,
    });
    const judul = dusun ? 'Edit Dusun' : 'Tambah Dusun';
    const ubah = (k) => (e) => setData(k, e.target.value);
    const kirim = (e) => { e.preventDefault(); dusun ? put(`${URL_DUSUN}/${dusun.id}`) : post(URL_DUSUN); };

    return (
        <EmployeeLayout aktif="wilayah-dusun" judul="Wilayah Dusun" latar={<LatarPeta />}>
            <Head title={judul} />
            <Link href={URL_DUSUN} className="inline-flex items-center gap-1.5 text-sm font-semibold text-cta"><ArrowLeft className="h-4 w-4" />Kembali ke Wilayah Dusun</Link>
            <div>
                <h1 className="text-2xl font-bold text-navy">{judul}</h1>
                <p className="mt-1 text-sm text-muted">Catat informasi wilayah, kepala dusun, dan jumlah RT/RW untuk dusun.</p>
            </div>
            <form onSubmit={kirim} className="grid items-start gap-6 lg:grid-cols-[1fr_380px]">
                <Bagian no="01" judul="Informasi Wilayah" ket="Identitas dan lokasi kantor dusun.">
                    <Field label="Nama dusun" wajib galat={errors.nama}><input className={kolom} placeholder="Contoh: Cibodas" value={data.nama} onChange={ubah('nama')} /></Field>
                    <Field label="Alamat kantor dusun"><textarea rows={3} className={kolom} placeholder="Contoh: Jl. Raya Cibodas No. 12, Desa Sukamaju" value={data.alamat} onChange={ubah('alamat')} /></Field>
                    <Field label="Deskripsi wilayah" opsional hint="Contoh: permukiman, lahan pertanian, atau batas wilayah."><textarea rows={3} className={kolom} placeholder="Jelaskan karakteristik atau kondisi wilayah dusun." value={data.deskripsi} onChange={ubah('deskripsi')} /></Field>
                </Bagian>

                <div className="space-y-6">
                    <Bagian no="02" judul="Kepala Dusun" ket="Identitas dan kontak kepala dusun.">
                        <Field label="Nama kepala dusun" opsional><input className={kolom} placeholder="Masukkan nama lengkap" value={data.kepala_nama} onChange={ubah('kepala_nama')} /></Field>
                        <Field label="NIK kepala dusun" opsional hint="Isi dengan angka tanpa spasi."><input inputMode="numeric" maxLength={16} className={kolom} placeholder="Masukkan 16 digit NIK" value={data.kepala_nik} onChange={ubah('kepala_nik')} /></Field>
                        <Field label="Nomor telepon" opsional>
                            <span className="relative block"><span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted">+62</span>
                                <input inputMode="tel" className={`${kolom} !pl-12`} placeholder="Contoh: 812 3456 7890" value={data.kepala_telepon} onChange={ubah('kepala_telepon')} /></span>
                        </Field>
                    </Bagian>
                    <Bagian no="03" judul="Pembagian RT/RW" ket="Jumlah RT dan RW yang tercatat di wilayah ini.">
                        <div className="grid grid-cols-2 gap-3">
                            <Field label="Jumlah RT" wajib><input type="number" min={0} className={kolom} value={data.rt} onChange={ubah('rt')} /></Field>
                            <Field label="Jumlah RW" wajib><input type="number" min={0} className={kolom} value={data.rw} onChange={ubah('rw')} /></Field>
                        </div>
                    </Bagian>
                </div>

                <div className={`${kartu} flex items-center justify-between gap-3 lg:col-span-2`}>
                    <p className="text-xs text-muted">* Wajib diisi</p>
                    <div className="flex gap-3">
                        <Link href={URL_DUSUN} className={putih}>Batal</Link>
                        <button disabled={processing} className={biru}><Save className="h-4 w-4" />Simpan Dusun</button>
                    </div>
                </div>
            </form>
        </EmployeeLayout>
    );
}