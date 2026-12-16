import { useState } from 'react';
import { FileText, ImagePlus, Paperclip, X } from 'lucide-react';
import { idBaru, ukuranFile } from './proyekformat';

const EKSTENSI_DOKUMEN = /\.(pdf|docx?|xlsx?)$/i;

// Pilih file dengan pratinjau lokal (belum diunggah ke server). Induk menyimpan daftar file di state-nya.
//   jenis: 'gambar' (pratinjau thumbnail) | 'dokumen' (daftar nama dan ukuran)
//   nilai: [{ id, nama, ukuran, url? }]; file lama (sudah tersimpan) boleh ikut ditampilkan dan dihapus.
export default function FilePicker({ id, label, petunjuk, accept, multiple = false, jenis = 'gambar', maksMB = 2, nilai = [], onTambah, onHapus, galat, tampilkanDaftar = true }) {
    const [pesan, setPesan] = useState('');
    const [seret, setSeret] = useState(false);
    const gambar = jenis === 'gambar';

    const proses = (daftar) => {
        const lolos = [];
        const tolak = [];
        for (const f of Array.from(daftar ?? [])) {
            if (gambar && !f.type.startsWith('image/')) tolak.push(`${f.name} bukan gambar`);
            else if (!gambar && !EKSTENSI_DOKUMEN.test(f.name)) tolak.push(`${f.name} bukan PDF, Word, atau Excel`);
            else if (f.size > maksMB * 1048576) tolak.push(`${f.name} lebih dari ${maksMB} MB`);
            else lolos.push({ id: idBaru('u'), nama: f.name, ukuran: f.size, file: f, url: gambar ? URL.createObjectURL(f) : null });
        }
        setPesan(tolak.length ? `Tidak diterima: ${tolak.join('; ')}.` : '');
        if (lolos.length) onTambah(multiple ? lolos : lolos.slice(0, 1));
    };

    const hapus = (f) => {
        if (f.url?.startsWith('blob:')) URL.revokeObjectURL(f.url);
        onHapus(f.id);
    };

    const Ikon = gambar ? ImagePlus : Paperclip;
    const pesanGalat = galat || pesan;

    return (
        <div>
            <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">{label}</label>
            <div
                onDragOver={(e) => { e.preventDefault(); setSeret(true); }}
                onDragLeave={() => setSeret(false)}
                onDrop={(e) => { e.preventDefault(); setSeret(false); proses(e.dataTransfer.files); }}
                className={`relative flex flex-col items-center gap-1 rounded-xl border-2 border-dashed px-4 py-5 text-center transition-colors focus-within:ring-[3px] focus-within:ring-primary/40 ${seret ? 'border-cta bg-soft' : pesanGalat ? 'border-alert bg-white' : 'border-edge bg-surface hover:border-primary'}`}
            >
                <Ikon className="h-6 w-6 text-cta" aria-hidden="true" />
                <p className="text-sm font-semibold text-navy">
                    <span className="text-cta">Pilih {gambar ? 'foto' : 'dokumen'}</span> atau seret ke sini
                </p>
                <p className="text-xs text-muted">{petunjuk ?? `Maksimal ${maksMB} MB per file`}</p>
                <input
                    id={id}
                    type="file"
                    accept={accept}
                    multiple={multiple}
                    onChange={(e) => { proses(e.target.files); e.target.value = ''; }}
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
            </div>
            {pesanGalat && <p role="alert" className="mt-1.5 text-[13px] font-medium text-alert">{pesanGalat}</p>}

            {tampilkanDaftar && nilai.length > 0 && (
                gambar ? (
                    <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {nilai.map((f) => (
                            <li key={f.id} className="group relative overflow-hidden rounded-xl border border-line bg-white">
                                <img src={f.url} alt={`Pratinjau ${f.nama}`} className="aspect-[4/3] w-full object-cover" />
                                <p className="truncate px-2.5 py-1.5 text-xs text-muted" title={f.nama}>{f.nama}</p>
                                <button type="button" onClick={() => hapus(f)} aria-label={`Hapus ${f.nama}`} className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-white/95 text-navy shadow hover:bg-white hover:text-alert focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                                    <X className="h-4 w-4" aria-hidden="true" />
                                </button>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <ul className="mt-3 space-y-2">
                        {nilai.map((f) => (
                            <li key={f.id} className="flex items-center gap-3 rounded-xl border border-line bg-white px-3 py-2.5">
                                <FileText className="h-5 w-5 shrink-0 text-cta" aria-hidden="true" />
                                <span className="min-w-0 flex-1">
                                    <span className="block truncate text-sm font-medium text-navy">{f.nama}</span>
                                    <span className="text-xs text-muted">{ukuranFile(f.ukuran)}</span>
                                </span>
                                <button type="button" onClick={() => hapus(f)} aria-label={`Hapus ${f.nama}`} className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-body hover:bg-surface hover:text-alert focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                                    <X className="h-4 w-4" aria-hidden="true" />
                                </button>
                            </li>
                        ))}
                    </ul>
                )
            )}
        </div>
    );
}

