import { useEffect, useRef, useState } from 'react';
import { Link } from '@inertiajs/react';
import Svg from '../../../components/ui/icon';

// Kartu profil warga: foto (pratinjau), nama, status verifikasi, NIK/KK, tombol ajukan surat.
export default function ProfilSection({ user }) {
    const inputRef = useRef(null);
    const [foto, setFoto] = useState(null); // hanya pratinjau di browser; unggah ke server menyusul
    const [galat, setGalat] = useState('');

    useEffect(() => () => foto && URL.revokeObjectURL(foto), [foto]);

    const pilihFoto = (e) => {
        const file = e.target.files?.[0];
        e.target.value = '';
        if (!file) return;
        if (!file.type.startsWith('image/')) return setGalat('Pilih berkas gambar (JPG, PNG, atau WebP).');
        if (file.size > 2 * 1024 * 1024) return setGalat('Ukuran foto maksimal 2 MB.');
        setGalat('');
        setFoto(URL.createObjectURL(file));
    };

    return (
        <section aria-labelledby="judul-profil" className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-4">
                    <div className="relative shrink-0">
                        {foto ? (
                            <img src={foto} alt={`Foto profil ${user.nama}`} className="h-[72px] w-[72px] rounded-full object-cover ring-2 ring-white" />
                        ) : (
                            <span className="grid h-[72px] w-[72px] place-items-center rounded-full bg-cta text-3xl font-bold text-white" aria-hidden="true">
                                {user.nama.trim().charAt(0).toUpperCase()}
                            </span>
                        )}
                        <button
                            type="button"
                            onClick={() => inputRef.current?.click()}
                            aria-label="Ganti foto profil"
                            className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full border border-[#E2E8F0] bg-white text-body shadow-sm transition-colors hover:text-cta focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary"
                        >
                            <Svg className="h-4 w-4">
                                <path d="M4 8h3l1.5-2h7L17 8h3v11H4z" />
                                <circle cx="12" cy="13" r="3.2" />
                            </Svg>
                        </button>
                        <input ref={inputRef} type="file" accept="image/*" onChange={pilihFoto} className="sr-only" tabIndex={-1} aria-hidden="true" />
                    </div>

                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <h1 id="judul-profil" className="truncate text-xl font-bold tracking-[-0.01em] text-navy">{user.nama}</h1>
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF3] px-2.5 py-1 text-[11px] font-semibold text-[#15803D]" title="Identitas terverifikasi">
                                <Svg className="h-3.5 w-3.5">
                                    <path d="M12 3l2.2 1.7 2.8-.2.9 2.7 2.3 1.6-.9 2.7.9 2.7-2.3 1.6-.9 2.7-2.8-.2L12 21l-2.2-1.7-2.8.2-.9-2.7L3.8 15.2l.9-2.7-.9-2.7 2.3-1.6.9-2.7 2.8.2z" />
                                    <path d="M8.8 12.2l2.3 2.3 4.2-4.6" />
                                </Svg>
                                Terverifikasi
                            </span>
                        </div>
                        <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px] text-muted">
                            <span>NIK <span className="font-mono font-semibold text-cta">{user.nik || '-'}</span></span>
                            <span aria-hidden="true" className="text-[#CBD5E1]">|</span>
                            <span>KK <span className="font-mono font-semibold text-body">{user.no_kk || 'belum diisi'}</span></span>
                        </p>
                        {galat && <p role="alert" className="mt-1.5 text-[13px] font-medium text-alert">{galat}</p>}
                    </div>
                </div>

                {/* TODO(backend): arahkan ke halaman form pengajuan surat bila sudah tersedia. */}
                <Link
                    href="/#layanan-surat"
                    className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-cta bg-cta px-5 text-sm font-semibold text-white transition-colors hover:border-cta-hover hover:bg-cta-hover focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                    <Svg className="h-4 w-4"><path d="M12 5v14M5 12h14" /></Svg>
                    Ajukan Surat Mandiri
                </Link>
            </div>
        </section>
    );
}