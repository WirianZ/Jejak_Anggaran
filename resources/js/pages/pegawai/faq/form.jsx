import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, MessageCircleQuestion } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import { kartu, biru, putih } from '../../../features/dashboard-pegawai/jenis-surat/bagian';
import Field, { kolom } from '../../../features/dashboard-pegawai/wilayah-dusun/field';
import { URL_FAQ, ikonKotak } from '../../../features/dashboard-pegawai/faq/konstanta';
import PilihStatus from '../../../features/dashboard-pegawai/faq/pilihstatus';
import Panduan from '../../../features/dashboard-pegawai/faq/panduan';

export default function FormFaq({ faq, urutanBaru }) {
    const { data, setData, post, put, processing, errors } = useForm({
        pertanyaan: faq?.pertanyaan ?? '',
        jawaban: faq?.jawaban ?? '',
        tampil: faq?.tampil ?? true,
        urutan: urutanBaru,
    });
    const edit = Boolean(faq);
    const judul = edit ? 'Edit FAQ' : 'Tambah FAQ';
    const kirim = (e) => { e.preventDefault(); edit ? put(`${URL_FAQ}/${faq.id}`) : post(URL_FAQ); };

    return (
        <EmployeeLayout aktif="faq" judul="FAQ Management">
            <Head title={judul} />
            <Link href={URL_FAQ} className="inline-flex items-center gap-1.5 text-sm font-semibold text-cta"><ArrowLeft className="h-4 w-4" />Kembali ke FAQ Management</Link>
            <div>
                <h1 className="text-2xl font-bold text-navy">{judul}</h1>
                <p className="mt-1 text-sm text-muted">{edit ? 'Perbarui pertanyaan, jawaban, dan pengaturan publikasi.' : 'Buat pertanyaan dan jawaban baru untuk halaman publik Jejak Anggaran.'}</p>
            </div>
            <div className="grid items-start gap-6 lg:grid-cols-[1fr_300px]">
                <form onSubmit={kirim} className={`${kartu} !p-0`}>
                    <div className="flex items-center gap-3 border-b border-line px-6 py-4">
                        <span className={ikonKotak}><MessageCircleQuestion className="h-5 w-5" aria-hidden="true" /></span>
                        <div><h2 className="font-bold text-navy">Detail FAQ</h2><p className="text-xs text-muted">Kolom bertanda * wajib diisi.</p></div>
                    </div>
                    <div className="space-y-5 px-6 py-5">
                        <Field label="Pertanyaan" wajib galat={errors.pertanyaan}>
                            <input className={kolom} placeholder="Tulis pertanyaan yang sering diajukan warga" value={data.pertanyaan} onChange={(e) => setData('pertanyaan', e.target.value)} />
                        </Field>
                        <Field label="Jawaban" wajib galat={errors.jawaban} hint="Mulai dengan jawaban langsung, lalu tambahkan penjelasan jika perlu.">
                            <textarea rows={6} className={kolom} placeholder="Tulis jawaban dengan bahasa yang mudah dipahami." value={data.jawaban} onChange={(e) => setData('jawaban', e.target.value)} />
                        </Field>
                        <div className="grid gap-4 sm:grid-cols-[1fr_180px]">
                            <div>
                                <p className="mb-1.5 text-[13px] font-semibold text-navy">Status publikasi</p>
                                <PilihStatus nilai={data.tampil} onChange={(v) => setData('tampil', v)} />
                                <p className="mt-1 text-xs text-muted">Tampil: terlihat oleh warga. Sembunyi: hanya terlihat oleh admin.</p>
                            </div>
                            <Field label="Urutan tampil" hint="1 tampil paling awal.">
                                <input type="number" min={1} className={kolom} value={data.urutan} onChange={(e) => setData('urutan', e.target.value)} />
                            </Field>
                        </div>
                    </div>
                    <div className="flex justify-end gap-3 border-t border-line px-6 py-4">
                        <Link href={URL_FAQ} className={putih}>Batal</Link>
                        <button disabled={processing} className={biru}>{edit ? 'Simpan Perubahan' : 'Simpan FAQ'}</button>
                    </div>
                </form>
                <Panduan />
            </div>
        </EmployeeLayout>
    );
}