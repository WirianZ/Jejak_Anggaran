import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, MessageCircleQuestion, Save } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import Field from '../../../features/dashboard-pegawai/wilayah-dusun/field';
import { URL_FAQ } from '../../../features/dashboard-pegawai/faq/konstanta';
import PilihStatus from '../../../features/dashboard-pegawai/faq/pilihstatus';
import Panduan from '../../../features/dashboard-pegawai/faq/panduan';

const inputKelas =
    'w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-blue-500/20 sm:text-sm';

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
            <Head title={`${judul} - PrajaHub`} />

            <Link
                href={URL_FAQ}
                className="inline-flex h-9 w-fit items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30"
            >
                <ArrowLeft className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                Kembali ke FAQ Management
            </Link>

            <div>
                <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">{judul}</h1>
                <p className="mt-1 text-xs text-slate-500 sm:text-[13px]">
                    {edit ? 'Perbarui pertanyaan, jawaban, dan pengaturan publikasi.' : 'Buat pertanyaan dan jawaban baru untuk halaman publik PrajaHub.'}
                </p>
            </div>

            <div className="grid items-start gap-5 lg:grid-cols-[1fr_290px]">
                <form onSubmit={kirim} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5 sm:px-6 sm:py-4">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
                            <MessageCircleQuestion className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                            <h2 className="text-[15px] font-bold tracking-tight text-slate-900">Detail FAQ</h2>
                            <p className="text-xs text-slate-500">Kolom bertanda * wajib diisi.</p>
                        </div>
                    </div>

                    <div className="space-y-4 px-4 py-4 sm:px-6 sm:py-5">
                        <Field label="Pertanyaan" wajib galat={errors.pertanyaan}>
                            <input
                                className={`${inputKelas} h-11 sm:h-10`}
                                placeholder="Tulis pertanyaan yang sering diajukan warga"
                                value={data.pertanyaan}
                                onChange={(e) => setData('pertanyaan', e.target.value)}
                            />
                        </Field>

                        <Field label="Jawaban" wajib galat={errors.jawaban} hint="Mulai dengan jawaban langsung, lalu tambahkan penjelasan jika perlu.">
                            <textarea
                                rows={5}
                                className={`${inputKelas} resize-y`}
                                placeholder="Tulis jawaban dengan bahasa yang mudah dipahami."
                                value={data.jawaban}
                                onChange={(e) => setData('jawaban', e.target.value)}
                            />
                        </Field>

                        <div className="grid gap-4 sm:grid-cols-[1fr_160px]">
                            <div>
                                <p className="mb-1.5 text-[13px] font-semibold text-slate-800">Status publikasi</p>
                                <PilihStatus nilai={data.tampil} onChange={(v) => setData('tampil', v)} />
                                <p className="mt-1.5 text-xs text-slate-500">Tampil: terlihat oleh warga. Sembunyi: hanya admin.</p>
                            </div>
                            <Field label="Urutan tampil" hint="1 tampil paling awal.">
                                <input
                                    type="number"
                                    min={1}
                                    className={`${inputKelas} h-11 tabular-nums sm:h-10`}
                                    value={data.urutan}
                                    onChange={(e) => setData('urutan', e.target.value)}
                                />
                            </Field>
                        </div>
                    </div>

                    <div className="flex flex-col-reverse gap-2 border-t border-slate-100 bg-slate-50/50 px-4 py-3.5 sm:flex-row sm:justify-end sm:px-6">
                        <Link
                            href={URL_FAQ}
                            className="inline-flex h-10 w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:w-auto"
                        >
                            Batal
                        </Link>
                        <button
                            disabled={processing}
                            className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 active:bg-blue-800 disabled:opacity-60 sm:w-auto"
                        >
                            <Save className="h-3.5 w-3.5" aria-hidden="true" />
                            {edit ? 'Simpan Perubahan' : 'Simpan FAQ'}
                        </button>
                    </div>
                </form>

                <Panduan />
            </div>
        </EmployeeLayout>
    );
}
