import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Plus, Save, Trash2 } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import { kartu, biru, putih, Bagian } from '../../../features/dashboard-pegawai/jenis-surat/bagian';
import { URL_DUSUN } from '../../../features/dashboard-pegawai/wilayah-dusun/konstanta';
import LatarPeta from '../../../features/dashboard-pegawai/wilayah-dusun/latarpeta';
import Field, { kolom } from '../../../features/dashboard-pegawai/wilayah-dusun/field';

const barisBaru = () => ({ id: null, rw: '', rt: '', jumlah_penduduk: 0, jumlah_kk: 0 });
const sel = `${kolom} !mt-0`;

export default function FormDusun({ dusun }) {
    const { data, setData, post, put, processing, errors } = useForm({
        nama: dusun?.nama ?? '',
        kepala_nama: dusun?.kepala?.nama ?? '',
        kepala_telepon: dusun?.kepala && dusun.kepala.telepon !== '-' ? dusun.kepala.telepon : '',
        wilayah: dusun?.wilayah ?? [barisBaru()],
    });
    const judul = dusun ? 'Edit Dusun' : 'Tambah Dusun';
    const ubah = (k) => (e) => setData(k, e.target.value);
    const ubahBaris = (i, k) => (e) => setData('wilayah', data.wilayah.map((b, n) => (n === i ? { ...b, [k]: e.target.value } : b)));
    const tambah = () => setData('wilayah', [...data.wilayah, barisBaru()]);
    const hapus = (i) => setData('wilayah', data.wilayah.filter((_, n) => n !== i));
    const kirim = (e) => { e.preventDefault(); dusun ? put(`${URL_DUSUN}/${dusun.id}`) : post(URL_DUSUN); };
    const galatBaris = Object.keys(errors).filter((k) => k.startsWith('wilayah')).map((k) => errors[k])[0];

    return (
        <EmployeeLayout aktif="wilayah-dusun" judul="Wilayah Dusun" latar={<LatarPeta />}>
            <Head title={judul} />
            <Link href={URL_DUSUN} className="inline-flex items-center gap-1.5 text-sm font-semibold text-cta"><ArrowLeft className="h-4 w-4" />Kembali ke Wilayah Dusun</Link>
            <div>
                <h1 className="text-2xl font-bold text-navy">{judul}</h1>
                <p className="mt-1 text-sm text-muted">Catat nama dusun, kepala dusun, dan daftar RT/RW beserta jumlah penduduknya.</p>
            </div>
            <form onSubmit={kirim} className="grid items-start gap-6 lg:grid-cols-[1fr_380px]">
                <div className="space-y-6">
                    <Bagian no="01" judul="Informasi Dusun" ket="Nama dusun sesuai data wilayah desa.">
                        <Field label="Nama dusun" wajib galat={errors.nama}><input className={kolom} placeholder="Contoh: Cibodas" value={data.nama} onChange={ubah('nama')} /></Field>
                    </Bagian>

                    <Bagian no="03" judul="Daftar RT/RW" ket="Satu baris untuk setiap RT di dalam RW.">
                        <div className="hidden grid-cols-[80px_80px_1fr_1fr_40px] gap-2 text-xs font-semibold text-muted sm:grid">
                            <span>RW</span><span>RT</span><span>Jumlah penduduk</span><span>Jumlah KK</span><span />
                        </div>
                        <div className="space-y-2">
                            {data.wilayah.map((b, i) => (
                                <div key={b.id ?? `baru-${i}`} className="grid grid-cols-2 gap-2 sm:grid-cols-[80px_80px_1fr_1fr_40px]">
                                    <input aria-label={`RW baris ${i + 1}`} maxLength={5} placeholder="001" className={sel} value={b.rw} onChange={ubahBaris(i, 'rw')} />
                                    <input aria-label={`RT baris ${i + 1}`} maxLength={5} placeholder="001" className={sel} value={b.rt} onChange={ubahBaris(i, 'rt')} />
                                    <input aria-label={`Jumlah penduduk baris ${i + 1}`} type="number" min={0} className={sel} value={b.jumlah_penduduk} onChange={ubahBaris(i, 'jumlah_penduduk')} />
                                    <input aria-label={`Jumlah KK baris ${i + 1}`} type="number" min={0} className={sel} value={b.jumlah_kk} onChange={ubahBaris(i, 'jumlah_kk')} />
                                    <button type="button" aria-label={`Hapus baris ${i + 1}`} disabled={data.wilayah.length === 1} onClick={() => hapus(i)} className={`${putih} !h-[42px] !px-0`}><Trash2 className="h-4 w-4" /></button>
                                </div>
                            ))}
                        </div>
                        {galatBaris && <p role="alert" className="text-xs font-medium text-alert">{galatBaris}</p>}
                        <button type="button" onClick={tambah} className={putih}><Plus className="h-4 w-4" />Tambah RT/RW</button>
                    </Bagian>
                </div>

                <Bagian no="02" judul="Kepala Dusun" ket="Nama dan kontak kepala dusun.">
                    <Field label="Nama kepala dusun" opsional galat={errors.kepala_nama}><input className={kolom} placeholder="Masukkan nama lengkap" value={data.kepala_nama} onChange={ubah('kepala_nama')} /></Field>
                    <Field label="Nomor telepon" opsional galat={errors.kepala_telepon}>
                        <span className="relative block"><span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted">+62</span>
                            <input inputMode="tel" className={`${kolom} !pl-12`} placeholder="Contoh: 812 3456 7890" value={data.kepala_telepon} onChange={ubah('kepala_telepon')} /></span>
                    </Field>
                </Bagian>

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
