import { useEffect, useRef, useState } from 'react';
import { FileText, ImagePlus, Upload, X } from 'lucide-react';
import FormField from '../partisipasi/formfield';

const TIPE = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
const ukuranTeks = (b) => (b >= 1048576 ? `${(b / 1048576).toLocaleString('id-ID', { maximumFractionDigits: 1 })} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);

// Kolom unggah berkas (JPG, PNG, WEBP, PDF) dengan daftar dan pratinjau gambar.
// onChange(daftarFile) dipanggil setiap daftar berubah. maks = jumlah berkas, maksMB = ukuran per berkas.
export default function BerkasField({ id, label, petunjuk, error, onChange, maks = 3, maksMB = 2, gambarSaja = false, ikon: Ikon = Upload }) {
    const [daftar, setDaftar] = useState([]); // [{ file, url }]
    const [galat, setGalat] = useState('');
    const inputRef = useRef(null);

    useEffect(() => () => daftar.forEach((d) => d.url && URL.revokeObjectURL(d.url)), []); // eslint-disable-line react-hooks/exhaustive-deps

    const ubah = (baru) => {
        setDaftar(baru);
        onChange(baru.map((d) => d.file));
    };

    const pilih = (e) => {
        const files = [...(e.target.files ?? [])];
        e.target.value = '';
        if (!files.length) return;
        const boleh = gambarSaja ? TIPE.slice(0, 3) : TIPE;
        const tambahan = [];
        for (const f of files) {
            if (!boleh.includes(f.type)) return setGalat(gambarSaja ? 'Berkas harus berupa gambar (JPG, PNG, atau WEBP).' : 'Format berkas harus JPG, PNG, WEBP, atau PDF.');
            if (f.size > maksMB * 1024 * 1024) return setGalat(`Ukuran "${f.name}" melebihi ${maksMB} MB.`);
            tambahan.push({ file: f, url: f.type.startsWith('image/') ? URL.createObjectURL(f) : null });
        }
        if (daftar.length + tambahan.length > maks) {
            tambahan.forEach((d) => d.url && URL.revokeObjectURL(d.url));
            return setGalat(`Maksimal ${maks} berkas.`);
        }
        setGalat('');
        ubah([...daftar, ...tambahan]);
    };

    const hapus = (i) => {
        daftar[i].url && URL.revokeObjectURL(daftar[i].url);
        setGalat('');
        ubah(daftar.filter((_, k) => k !== i));
    };

    return (
        <FormField id={id} label={label} error={galat || error}>
            <input ref={inputRef} id={id} type="file" multiple={maks > 1} accept={gambarSaja ? 'image/*' : '.jpg,.jpeg,.png,.webp,.pdf'} onChange={pilih} className="peer sr-only" />
            {daftar.length < maks && (
                <label htmlFor={id} className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-primary/50 bg-surface px-4 py-3.5 transition-colors hover:bg-soft peer-focus-visible:ring-[3px] peer-focus-visible:ring-primary/30">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-primary-dark ring-1 ring-line"><Ikon className="h-4 w-4" aria-hidden="true" /></span>
                    <span className="min-w-0">
                        <span className="block text-[13px] font-semibold text-navy">{daftar.length ? 'Tambah berkas lain' : 'Pilih berkas'}</span>
                        <span className="block text-[11px] text-body">{petunjuk ?? `${gambarSaja ? 'JPG, PNG, WEBP' : 'JPG, PNG, WEBP, PDF'}, maks. ${maksMB} MB per berkas`}</span>
                    </span>
                </label>
            )}
            {daftar.length > 0 && (
                <ul className="mt-2 space-y-2">
                    {daftar.map((d, i) => (
                        <li key={d.file.name + i} className="flex items-center gap-3 rounded-xl border border-line bg-white p-2">
                            {d.url ? (
                                <img src={d.url} alt={`Pratinjau ${d.file.name}`} className="h-11 w-11 shrink-0 rounded-lg object-cover" />
                            ) : (
                                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#FFEDD5] text-[#9A3412]"><FileText className="h-5 w-5" aria-hidden="true" /></span>
                            )}
                            <span className="min-w-0 flex-1">
                                <span className="block truncate text-[13px] font-semibold text-navy">{d.file.name}</span>
                                <span className="block text-[11px] text-body">{ukuranTeks(d.file.size)}</span>
                            </span>
                            <button type="button" onClick={() => hapus(i)} aria-label={`Hapus ${d.file.name}`} className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-body transition-colors hover:bg-surface hover:text-navy focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary">
                                <X className="h-4 w-4" aria-hidden="true" />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </FormField>
    );
}

export { ImagePlus };
