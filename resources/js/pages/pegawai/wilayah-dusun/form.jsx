import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Plus, Save, Trash2 } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import { aksiHapus } from '../../../components/ui/aksi';
import { URL_DUSUN } from '../../../features/dashboard-pegawai/wilayah-dusun/konstanta';
import LatarPeta from '../../../features/dashboard-pegawai/wilayah-dusun/latarpeta';
import Field from '../../../features/dashboard-pegawai/wilayah-dusun/field';

const barisBaru = () => ({ id: null, rw: '', rt: '', ketua_rw: '', ketua_rt: '', jumlah_penduduk: 0, jumlah_kk: 0 });
const inputKelas =
    'h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-base text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-blue-500/20 sm:h-9 sm:text-xs';

function Seksi({ no, judul, ket, children }) {
    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <header className="flex items-start gap-3 border-b border-slate-100 pb-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-blue-100 bg-blue-50 text-xs font-extrabold text-blue-600 tabular-nums">
                    {no}
                </span>
                <div>
                    <h2 className="text-[15px] font-bold tracking-tight text-slate-900">{judul}</h2>
                    <p className="mt-0.5 text-xs text-slate-500">{ket}</p>
                </div>
            </header>
            <div className="mt-4 space-y-3.5">{children}</div>
        </section>
    );
}

export default function FormDusun({ dusun }) {
    const { data, setData, post, put, processing, errors } = useForm({
        nama: dusun?.nama ?? '',
        alamat: dusun?.alamat && dusun.alamat !== '-' ? dusun.alamat : '',
        deskripsi: dusun?.deskripsi && dusun.deskripsi !== '-' ? dusun.deskripsi : '',
        kepala_nama: dusun?.kepala?.nama ?? '',
        kepala_nik: dusun?.kepala && dusun.kepala.nik !== '-' ? dusun.kepala.nik : '',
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
            <Head title={`${judul} - PrajaHub`} />

            <Link
                href={URL_DUSUN}
                className="inline-flex h-9 w-fit items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30"
            >
                <ArrowLeft className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                Kembali ke Wilayah Dusun
            </Link>

            <div>
                <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">{judul}</h1>
                <p className="mt-1 text-xs text-slate-500 sm:text-[13px]">Catat nama dusun, kepala dusun, dan daftar RT/RW beserta jumlah penduduknya.</p>
            </div>

            <form onSubmit={kirim} className="grid items-start gap-5 lg:grid-cols-[1fr_340px]">
                <div className="space-y-5">
                    <Seksi no="01" judul="Informasi Dusun" ket="Nama dan identitas dusun sesuai data wilayah desa.">
                        <Field label="Nama dusun" wajib galat={errors.nama}>
                            <input className={inputKelas} placeholder="Contoh: Cibodas" value={data.nama} onChange={ubah('nama')} />
                        </Field>
                        <Field label="Alamat / patokan wilayah" opsional galat={errors.alamat}>
                            <input className={inputKelas} placeholder="Contoh: Jl. Raya Cibodas RT 01/01" value={data.alamat} onChange={ubah('alamat')} />
                        </Field>
                        <Field label="Keterangan / deskripsi singkat" opsional galat={errors.deskripsi}>
                            <textarea rows={2} className={`${inputKelas} h-auto py-2 resize-y`} placeholder="Gambaran umum wilayah dusun…" value={data.deskripsi} onChange={ubah('deskripsi')} />
                        </Field>
                    </Seksi>

                    <Seksi no="03" judul="Daftar RT/RW" ket="Satu baris untuk setiap RT di dalam RW.">
                        <div className="space-y-3">
                            {data.wilayah.map((b, i) => (
                                <div key={b.id ?? `baru-${i}`} className="grid grid-cols-2 items-end gap-2 rounded-xl border border-slate-200/80 bg-slate-50/50 p-3 sm:grid-cols-6">
                                    <label className="space-y-1">
                                        <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">RW</span>
                                        <input aria-label={`RW baris ${i + 1}`} maxLength={5} placeholder="001" className={inputKelas} value={b.rw} onChange={ubahBaris(i, 'rw')} />
                                    </label>
                                    <label className="space-y-1">
                                        <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">RT</span>
                                        <input aria-label={`RT baris ${i + 1}`} maxLength={5} placeholder="001" className={inputKelas} value={b.rt} onChange={ubahBaris(i, 'rt')} />
                                    </label>
                                    <label className="space-y-1">
                                        <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">Penduduk</span>
                                        <input aria-label={`Jumlah penduduk baris ${i + 1}`} type="number" min={0} className={`${inputKelas} tabular-nums`} value={b.jumlah_penduduk} onChange={ubahBaris(i, 'jumlah_penduduk')} />
                                    </label>
                                    <label className="space-y-1">
                                        <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">KK</span>
                                        <input aria-label={`Jumlah KK baris ${i + 1}`} type="number" min={0} className={`${inputKelas} tabular-nums`} value={b.jumlah_kk} onChange={ubahBaris(i, 'jumlah_kk')} />
                                    </label>
                                    <label className="col-span-2 space-y-1 sm:col-span-2">
                                        <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">Ketua RW (opsional)</span>
                                        <input aria-label={`Ketua RW baris ${i + 1}`} placeholder="Nama ketua RW" className={inputKelas} value={b.ketua_rw ?? ''} onChange={ubahBaris(i, 'ketua_rw')} />
                                    </label>
                                    <label className="col-span-2 space-y-1 sm:col-span-5">
                                        <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">Ketua RT (opsional)</span>
                                        <input aria-label={`Ketua RT baris ${i + 1}`} placeholder="Nama ketua RT" className={inputKelas} value={b.ketua_rt ?? ''} onChange={ubahBaris(i, 'ketua_rt')} />
                                    </label>
                                    <button
                                        type="button"
                                        aria-label={`Hapus baris ${i + 1}`}
                                        title="Hapus baris"
                                        disabled={data.wilayah.length === 1}
                                        onClick={() => hapus(i)}
                                        className={`${aksiHapus} col-span-2 ml-auto disabled:cursor-not-allowed disabled:opacity-40 sm:col-span-1`}
                                    >
                                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                                    </button>
                                </div>
                            ))}
                        </div>
                        {galatBaris && <p role="alert" className="text-xs font-medium text-rose-600">{galatBaris}</p>}
                        <button
                            type="button"
                            onClick={tambah}
                            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                        >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            Tambah RT/RW
                        </button>
                    </Seksi>
                </div>

                <Seksi no="02" judul="Kepala Dusun" ket="Nama, NIK, dan kontak kepala dusun.">
                    <Field label="Nama kepala dusun" opsional galat={errors.kepala_nama}>
                        <input className={inputKelas} placeholder="Masukkan nama lengkap" value={data.kepala_nama} onChange={ubah('kepala_nama')} />
                    </Field>
                    <Field label="NIK kepala dusun" opsional galat={errors.kepala_nik}>
                        <input inputMode="numeric" maxLength={16} className={`${inputKelas} font-mono`} placeholder="16 digit NIK" value={data.kepala_nik} onChange={(e) => setData('kepala_nik', e.target.value.replace(/\D/g, ''))} />
                    </Field>
                    <Field label="Nomor telepon" opsional galat={errors.kepala_telepon}>
                        <span className="relative block">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">+62</span>
                            <input inputMode="tel" className={`${inputKelas} pl-11 font-mono`} placeholder="812 3456 7890" value={data.kepala_telepon} onChange={ubah('kepala_telepon')} />
                        </span>
                    </Field>
                </Seksi>

                <div className="flex flex-col-reverse gap-2.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between lg:col-span-2">
                    <p className="text-center text-xs text-slate-400 sm:text-left">* Wajib diisi</p>
                    <div className="flex flex-col-reverse gap-2 sm:flex-row">
                        <Link
                            href={URL_DUSUN}
                            className="inline-flex h-10 w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:h-9 sm:w-auto"
                        >
                            Batal
                        </Link>
                        <button
                            disabled={processing}
                            className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 active:bg-blue-800 disabled:opacity-60 sm:h-9 sm:w-auto"
                        >
                            <Save className="h-3.5 w-3.5" aria-hidden="true" />
                            Simpan Dusun
                        </button>
                    </div>
                </div>
            </form>
        </EmployeeLayout>
    );
}
