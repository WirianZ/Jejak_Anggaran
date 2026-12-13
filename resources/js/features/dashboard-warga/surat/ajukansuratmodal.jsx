import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import ModalShell from '../shared/modalshell';
import BerkasField from '../shared/berkasfield';
import Berhasil from '../shared/berhasil';
import { tombolUtama, tombolSekunder } from '../shared/tombol';
import FormField, { inputClass } from '../partisipasi/formfield';

export default function AjukanSuratModal({ open, onClose, jenisSurat }) {
    return (
        <ModalShell open={open} onClose={onClose} judul="Ajukan Surat Mandiri" deskripsi="Pilih jenis surat, isi datanya, lalu lampirkan dokumen pendukung.">
            {(tutup) => <FormSurat tutup={tutup} jenisSurat={jenisSurat} />}
        </ModalShell>
    );
}

function FormSurat({ tutup, jenisSurat }) {
    const [kode, setKode] = useState(null);
    const { data, setData, post, processing, errors } = useForm({ id_surat: '', keperluan: '', data: {}, berkas: [] });
    const jenis = jenisSurat.find((j) => String(j.id) === String(data.id_surat));

    const kirim = (e) => {
        e.preventDefault();
        post('/dashboard/warga/surat', {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: (page) => setKode(page.props.flash.sukses),
        });
    };

    if (kode) {
        return <Berhasil judul="Permohonan terkirim" pesan="Permohonan Anda masuk antrean verifikasi." labelKode="Nomor permohonan" kode={kode} onTutup={tutup} />;
    }

    return (
        <form onSubmit={kirim} noValidate className="space-y-4">
            <FormField id="jenis-surat" label="Jenis surat" error={errors.id_surat}>
                <select id="jenis-surat" value={data.id_surat} onChange={(e) => setData((d) => ({ ...d, id_surat: e.target.value, data: {} }))} className={`${inputClass(errors.id_surat)} h-11`}>
                    <option value="">Pilih jenis surat…</option>
                    {jenisSurat.map((j) => <option key={j.id} value={j.id}>{j.nama}</option>)}
                </select>
            </FormField>

            <FormField id="keperluan" label="Keperluan pengajuan" error={errors.keperluan}>
                <input id="keperluan" value={data.keperluan} onChange={(e) => setData('keperluan', e.target.value)} className={`${inputClass(errors.keperluan)} h-11`} />
            </FormField>

            {Object.entries(jenis?.fields ?? {}).map(([kunci, label]) => (
                <FormField key={kunci} id={kunci} label={label} error={errors[`data.${kunci}`]}>
                    <input
                        id={kunci}
                        type={kunci.startsWith('tanggal_') ? 'date' : 'text'}
                        value={data.data[kunci] ?? ''}
                        onChange={(e) => setData('data', { ...data.data, [kunci]: e.target.value })}
                        className={`${inputClass(errors[`data.${kunci}`])} h-11`}
                    />
                </FormField>
            ))}

            <BerkasField
                id="berkas-surat"
                label="Dokumen pendukung"
                petunjuk="JPG, PNG, WebP, atau PDF, maksimal 2 MB per berkas"
                error={errors.berkas ?? errors['berkas.0']}
                onChange={(files) => setData('berkas', files)}
                maks={4}
            />

            <div className="flex justify-end gap-3">
                <button type="button" onClick={tutup} className={tombolSekunder}>Batal</button>
                <button type="submit" disabled={processing} className={tombolUtama}>
                    {processing ? 'Mengirim…' : 'Ajukan Surat'}
                </button>
            </div>
        </form>
    );
}