import { useEffect, useRef, useState } from 'react';
import { ImagePlus, X } from 'lucide-react';
import FormField from './formfield';

const MAX_MB = 5;

// Kolom unggah foto dengan pratinjau. `onChange(file)` dipanggil dengan File, atau null saat dihapus.
export default function PhotoField({ id = 'laporan-foto', error, onChange }) {
    const [preview, setPreview] = useState(null);
    const [localError, setLocalError] = useState('');
    const inputRef = useRef(null);

    // Bebaskan URL pratinjau lama saat berganti foto atau saat komponen dilepas.
    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    const pick = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (!file.type.startsWith('image/')) {
            setLocalError('File harus berupa gambar (JPG, PNG, atau WEBP).');
            return;
        }
        if (file.size > MAX_MB * 1024 * 1024) {
            setLocalError(`Ukuran foto maksimal ${MAX_MB} MB.`);
            return;
        }
        setLocalError('');
        setPreview(URL.createObjectURL(file));
        onChange(file);
    };

    const clear = () => {
        setPreview(null);
        setLocalError('');
        if (inputRef.current) inputRef.current.value = '';
        onChange(null);
    };

    return (
        <FormField id={id} label="Foto proyek" error={localError || error}>
            <input ref={inputRef} id={id} type="file" accept="image/*" onChange={pick} className="peer sr-only" />

            {preview ? (
                <div className="relative overflow-hidden rounded-xl border border-line">
                    <img src={preview} alt="Pratinjau foto yang dipilih" className="aspect-[16/9] w-full object-cover" />
                    <button
                        type="button"
                        onClick={clear}
                        aria-label="Hapus foto"
                        className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/95 text-navy shadow transition-colors hover:bg-white focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary"
                    >
                        <X className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                    </button>
                </div>
            ) : (
                <label
                    htmlFor={id}
                    className="flex cursor-pointer flex-col items-center gap-1 rounded-xl border border-dashed border-primary/50 bg-surface px-4 py-5 text-center transition-colors hover:bg-soft peer-focus-visible:ring-[3px] peer-focus-visible:ring-primary/30"
                >
                    <ImagePlus className="h-5 w-5 text-primary-dark" strokeWidth={1.8} aria-hidden="true" />
                    <span className="text-[13px] font-semibold text-navy">Pilih atau ambil foto</span>
                    <span className="text-[11px] text-body">JPG, PNG, atau WEBP, maksimal {MAX_MB} MB</span>
                </label>
            )}
        </FormField>
    );
}