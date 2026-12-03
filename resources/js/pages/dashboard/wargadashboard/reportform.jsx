import { useState } from 'react';
import { router } from '@inertiajs/react';
import { CheckCircle2, Send } from 'lucide-react';
import FormField, { inputClass } from './formfield';
import PhotoField from './photofield';
import { submitClass } from '../../../components/auth/field';

// Form laporan warga. submitUrl kosong = mode demo (tidak dikirim ke server).
// Saat dikirim ke Laravel, field yang dikirim: project_id, catatan, lokasi, foto (multipart).
export default function ReportForm({ projects, initialProjectId = '', submitUrl = null, onClose }) {
    const [values, setValues] = useState({ projectId: initialProjectId, catatan: '', lokasi: '' });
    const [foto, setFoto] = useState(null);
    const [errors, setErrors] = useState({});
    const [sending, setSending] = useState(false);
    const [done, setDone] = useState(false);

    const set = (key) => (e) => {
        setValues((v) => ({ ...v, [key]: e.target.value }));
        setErrors((er) => ({ ...er, [key]: undefined }));
    };

    const pickFoto = (file) => {
        setFoto(file);
        setErrors((er) => ({ ...er, foto: undefined }));
    };

    const validate = () => {
        const next = {};
        if (!values.projectId) next.projectId = 'Pilih proyek desa.';
        if (!foto) next.foto = 'Pilih foto terlebih dahulu.';
        if (!values.catatan.trim()) next.catatan = 'Tulis catatan Anda tentang proyek ini.';
        if (!values.lokasi.trim()) next.lokasi = 'Isi lokasi pengambilan foto.';
        return next;
    };

    const submit = (e) => {
        e.preventDefault();
        const next = validate();
        setErrors(next);
        if (Object.keys(next).length > 0) return;

        if (!submitUrl) return setDone(true);

        setSending(true);
        router.post(
            submitUrl,
            { project_id: values.projectId, catatan: values.catatan, lokasi: values.lokasi, foto },
            {
                forceFormData: true,
                preserveScroll: true,
                onSuccess: () => setDone(true),
                onError: (errs) => setErrors({ server: Object.values(errs)[0] ?? 'Gagal mengirim. Coba lagi.' }),
                onFinish: () => setSending(false),
            },
        );
    };

    if (done) {
        return (
            <div className="py-3 text-center">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-soft text-primary-dark">
                    <CheckCircle2 className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold tracking-[-0.01em] text-navy">Laporan terkirim</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-body">
                    Terima kasih sudah ikut mengawasi pembangunan desa. Laporan Anda akan diperiksa perangkat desa sebelum ditampilkan.
                </p>
                <button type="button" onClick={onClose} className={`${submitClass} mt-6`}>
                    Tutup
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={submit} noValidate className="space-y-4">
            <FormField id="laporan-proyek" label="Nama proyek desa" error={errors.projectId}>
                <select
                    id="laporan-proyek"
                    name="project_id"
                    value={values.projectId}
                    onChange={set('projectId')}
                    aria-invalid={errors.projectId ? 'true' : undefined}
                    aria-describedby={errors.projectId ? 'laporan-proyek-error' : undefined}
                    className={`${inputClass(errors.projectId)} h-11`}
                >
                    <option value="" disabled>
                        Pilih proyek desa
                    </option>
                    {projects.map((p) => (
                        <option key={p.id} value={p.id}>
                            {p.name}
                        </option>
                    ))}
                </select>
            </FormField>

            <PhotoField error={errors.foto} onChange={pickFoto} />

            <FormField id="laporan-catatan" label="Catatan warga" error={errors.catatan}>
                <textarea
                    id="laporan-catatan"
                    name="catatan"
                    rows={3}
                    maxLength={500}
                    value={values.catatan}
                    onChange={set('catatan')}
                    placeholder="Contoh: Saluran sudah digali tetapi belum tersambung ke sungai"
                    aria-invalid={errors.catatan ? 'true' : undefined}
                    aria-describedby={errors.catatan ? 'laporan-catatan-error' : undefined}
                    className={`${inputClass(errors.catatan)} resize-none py-2.5 leading-relaxed`}
                />
            </FormField>

            <FormField id="laporan-lokasi" label="Lokasi" error={errors.lokasi}>
                <input
                    id="laporan-lokasi"
                    name="lokasi"
                    type="text"
                    maxLength={100}
                    value={values.lokasi}
                    onChange={set('lokasi')}
                    placeholder="Contoh: Dusun Krajan RT 03"
                    aria-invalid={errors.lokasi ? 'true' : undefined}
                    aria-describedby={errors.lokasi ? 'laporan-lokasi-error' : undefined}
                    className={`${inputClass(errors.lokasi)} h-11`}
                />
            </FormField>

            {errors.server && (
                <p role="alert" className="text-xs font-medium text-red-600">
                    {errors.server}
                </p>
            )}

            <button type="submit" disabled={sending} className={`${submitClass} gap-2`}>
                <Send className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                {sending ? 'Mengirim…' : 'Kirim Laporan'}
            </button>
        </form>
    );
}