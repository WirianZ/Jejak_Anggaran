import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import Select2 from '../../../components/ui/select2';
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

    const fieldList = Array.isArray(jenis?.fields)
        ? jenis.fields
        : Object.entries(jenis?.fields ?? {}).map(([key, label]) => ({
            key,
            label,
            tipe: key.startsWith('tanggal_') ? 'Tanggal' : 'Teks',
            wajib: true,
        }));
    const berkasError = Object.entries(errors).find(([k]) => k === 'berkas' || k.startsWith('berkas.'))?.[1];

    return (
        <form onSubmit={kirim} noValidate className="space-y-4">
            <FormField id="jenis-surat" label="Jenis surat" error={errors.id_surat}>
                <Select2
                    id="jenis-surat"
                    value={data.id_surat}
                    onChange={(v) => setData((d) => ({ ...d, id_surat: v, data: {} }))}
                    options={jenisSurat.map((j) => ({ value: j.id, label: j.nama }))}
                    placeholder="Pilih jenis surat…"
                    error={Boolean(errors.id_surat)}
                    size="lg"
                    triggerClassName="bg-white"
                />
            </FormField>

            <FormField id="keperluan" label="Keperluan pengajuan" error={errors.keperluan}>
                <input id="keperluan" value={data.keperluan} onChange={(e) => setData('keperluan', e.target.value)} className={`${inputClass(errors.keperluan)} h-11`} />
            </FormField>

            {fieldList.map((f) => (
                <FormField key={f.key} id={f.key} label={`${f.label}${f.wajib ? '' : ' (opsional)'}`} error={errors[`data.${f.key}`]}>
                    <input
                        id={f.key}
                        type={f.tipe === 'Tanggal' ? 'date' : f.tipe === 'Angka' ? 'number' : 'text'}
                        value={data.data[f.key] ?? ''}
                        onChange={(e) => setData('data', { ...data.data, [f.key]: e.target.value })}
                        className={`${inputClass(errors[`data.${f.key}`])} h-11`}
                    />
                </FormField>
            ))}

            <BerkasField
                id="berkas-surat"
                label="Dokumen pendukung"
                petunjuk="JPG, PNG, WebP, atau PDF, maksimal 2 MB per berkas"
                error={berkasError}
                onChange={(files) => setData('berkas', files)}
                maks={4}
            />

            <div className="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row sm:justify-end">
                <button type="button" onClick={tutup} className={`${tombolSekunder} w-full sm:w-auto`}>Batal</button>
                <button type="submit" disabled={processing} className={`${tombolUtama} w-full sm:w-auto`}>
                    {processing ? 'Mengirim…' : 'Ajukan Surat'}
                </button>
            </div>
        </form>
    );
}