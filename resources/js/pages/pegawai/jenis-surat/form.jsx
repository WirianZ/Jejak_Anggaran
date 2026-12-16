import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Plus, X } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import Select2 from '../../../components/ui/select2';
import { URL_JENIS, kartu, biru, putih, Bagian, bacaDokumen } from '../../../features/dashboard-pegawai/jenis-surat/bagian';

const input = 'w-full rounded-xl border border-edge bg-white px-3.5 py-2.5 text-sm text-navy focus:border-primary-dark focus:outline-none focus:ring-[3px] focus:ring-primary/30';

export default function FormJenisSurat({ jenis }) {
    const { data, setData, post, put, transform, processing, errors } = useForm({
        nama_surat: jenis?.nama_surat ?? '',
        deskripsi: jenis?.deskripsi ?? '',
        dokumen: bacaDokumen(jenis?.persyaratan ?? ''),
        isian: jenis?.isian ?? [],
        aktif: jenis?.aktif ?? false,
    });
    const judul = jenis ? 'Edit Jenis Surat' : 'Tambah Jenis Surat';

    transform(({ dokumen, ...d }) => ({
        ...d,
        persyaratan: dokumen.filter((x) => x.nama.trim()).map((x) => x.nama.replaceAll('|', '') + (x.wajib ? '' : '|opsional')).join('\n'),
    }));

    const kirim = (e) => {
        e.preventDefault();
        jenis ? put(`${URL_JENIS}/${jenis.id}`) : post(URL_JENIS);
    };
    const ubah = (kunci, i, isi) => setData(kunci, data[kunci].map((x, n) => (n === i ? { ...x, ...isi } : x)));
    const buang = (kunci, i) => setData(kunci, data[kunci].filter((_, n) => n !== i));

    const baris = (kunci, kolom, x, i) => (
        <div key={i} className="flex flex-wrap items-center gap-2">
            <input aria-label="Nama" className={`${input} min-w-40 flex-1`} value={x[kolom]} onChange={(e) => ubah(kunci, i, { [kolom]: e.target.value })} />
            {kunci === 'isian' && (
                <Select2
                    ariaLabel="Tipe data"
                    value={x.tipe}
                    onChange={(v) => ubah(kunci, i, { tipe: v })}
                    options={['Teks', 'Angka', 'Tanggal']}
                    className="w-32 shrink-0"
                    triggerClassName="bg-white"
                />
            )}
            <button type="button" className={putih} onClick={() => ubah(kunci, i, { wajib: !x.wajib })}>{x.wajib ? 'Wajib' : 'Jika ada'}</button>
            <button type="button" aria-label="Hapus baris" className={putih} onClick={() => buang(kunci, i)}><X className="h-4 w-4" /></button>
        </div>
    );

    return (
        <EmployeeLayout aktif="master-jenis-surat" judul="Master Jenis Surat">
            <Head title={judul} />
            <Link href={URL_JENIS} className="inline-flex items-center gap-1.5 text-sm font-semibold text-cta"><ArrowLeft className="h-4 w-4" />Kembali ke Jenis Surat</Link>
            <div>
                <h1 className="text-2xl font-bold text-navy">{judul}</h1>
                <p className="mt-1 text-sm text-muted">Atur informasi, persyaratan, dan data isian layanan surat.</p>
            </div>
            {Object.values(errors)[0] && <p role="alert" className="text-sm font-medium text-alert">{Object.values(errors)[0]}</p>}

            <form onSubmit={kirim} className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
                <div className="space-y-6">
                    <Bagian no="01" judul="Informasi Dasar" ket="Ditampilkan kepada warga.">
                        <label className="block text-[13px] font-semibold text-navy">Nama surat *
                            <input className={input} value={data.nama_surat} onChange={(e) => setData('nama_surat', e.target.value)} />
                        </label>
                        <label className="block text-[13px] font-semibold text-navy">Deskripsi *
                            <textarea rows={3} className={input} value={data.deskripsi} onChange={(e) => setData('deskripsi', e.target.value)} />
                        </label>
                    </Bagian>
                    <Bagian no="02" judul="Dokumen Persyaratan" ket="Berkas yang harus diunggah warga.">
                        {data.dokumen.map((x, i) => baris('dokumen', 'nama', x, i))}
                        <button type="button" className={putih} onClick={() => setData('dokumen', [...data.dokumen, { nama: '', wajib: true }])}><Plus className="h-4 w-4" />Tambah Dokumen</button>
                    </Bagian>
                    <Bagian no="03" judul="Data Isian Warga" ket="Data yang diminta pada formulir pengajuan.">
                        {data.isian.map((x, i) => baris('isian', 'label', x, i))}
                        <button type="button" className={putih} onClick={() => setData('isian', [...data.isian, { label: '', tipe: 'Teks', wajib: true }])}><Plus className="h-4 w-4" />Tambah Kolom Data</button>
                    </Bagian>
                </div>

                <Bagian no="04" judul="Ketersediaan" ket="Apakah warga dapat mengajukan surat ini.">
                    <button type="button" role="switch" aria-checked={data.aktif} onClick={() => setData('aktif', !data.aktif)} className="flex w-full items-center justify-between rounded-xl border border-line px-4 py-3 text-sm font-semibold text-navy">
                        {data.aktif ? 'Aktif' : 'Nonaktif'}
                        <span className={`flex h-6 w-11 rounded-full p-0.5 ${data.aktif ? 'justify-end bg-cta' : 'bg-[#94A3B8]'}`}><span className="h-5 w-5 rounded-full bg-white" /></span>
                    </button>
                </Bagian>

                <div className={`${kartu} flex justify-end gap-3 lg:col-span-2`}>
                    <Link href={URL_JENIS} className={putih}>Batal</Link>
                    <button disabled={processing} className={biru}>Simpan Jenis Surat</button>
                </div>
            </form>
        </EmployeeLayout>
    );
}