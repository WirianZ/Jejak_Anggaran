import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Paperclip, Pencil } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import { URL_JENIS, biru, Lencana, Bagian, bacaDokumen } from '../../../features/dashboard-pegawai/jenis-surat/bagian';

const baris = 'flex items-center justify-between gap-3 rounded-xl border border-line px-4 py-3 text-sm text-navy';
const tanda = (wajib) => <span className="rounded-full bg-surface px-2.5 py-1 text-xs font-semibold text-muted">{wajib ? 'Wajib' : 'Jika ada'}</span>;

export default function DetailJenisSurat({ jenis }) {
    return (
        <EmployeeLayout aktif="master-jenis-surat" judul="Master Jenis Surat">
            <Head title={jenis.nama_surat} />
            <Link href={URL_JENIS} className="inline-flex items-center gap-1.5 text-sm font-semibold text-cta"><ArrowLeft className="h-4 w-4" />Kembali ke Jenis Surat</Link>
            <div className="flex flex-wrap items-end justify-between gap-4">
                <h1 className="text-2xl font-bold text-navy">Detail Jenis Surat</h1>
                <Link href={`${URL_JENIS}/${jenis.id}/edit`} className={biru}><Pencil className="h-4 w-4" />Edit Jenis Surat</Link>
            </div>
            <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
                <div className="space-y-6">
                    <Bagian judul={jenis.nama_surat} ket={jenis.deskripsi}>
                        <Lencana aktif={jenis.aktif} />
                        <p className="rounded-xl bg-surface px-4 py-3 text-sm text-body">Total pengajuan <b className="block text-lg text-navy">{jenis.jumlah}</b></p>
                    </Bagian>
                    <Bagian judul="Dokumen Persyaratan" ket="Berkas yang diminta saat warga mengajukan surat.">
                        {bacaDokumen(jenis.persyaratan).map((d, i) => (
                            <div key={i} className={baris}><span className="flex items-center gap-2"><Paperclip className="h-4 w-4 text-primary-dark" />{d.nama}</span>{tanda(d.wajib)}</div>
                        ))}
                    </Bagian>
                </div>
                <div className="space-y-6">
                    <Bagian judul="Data Isian Warga" ket={jenis.isian.length ? 'Kolom pada formulir pengajuan.' : 'Belum ada kolom isian.'}>
                        {jenis.isian.map((x, i) => <div key={i} className={baris}><span>{x.label} ({x.tipe})</span>{tanda(x.wajib)}</div>)}
                    </Bagian>
                    <Bagian judul="Template Surat" ket={jenis.template ? 'Template PDF tersedia dan digunakan.' : 'Template PDF belum tersedia.'} />
                </div>
            </div>
        </EmployeeLayout>
    );
}