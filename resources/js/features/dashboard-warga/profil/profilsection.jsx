import { useRef, useState } from 'react';
import { router } from '@inertiajs/react';
import Avatar from '../../../components/ui/avatar';
import Svg from '../../../components/ui/icon';

// Kartu profil warga: foto, nama, status verifikasi, dan NIK/KK.
export default function ProfilSection({ user }) {
    const inputRef = useRef(null);
    const [galat, setGalat] = useState('');

    const pilihFoto = (e) => {
        const file = e.target.files?.[0];
        e.target.value = '';
        if (!file) return;
        if (file.size > 2 * 1024 * 1024) return setGalat('Ukuran foto maksimal 2 MB.');
        setGalat('');
        router.post('/profile/foto', { foto: file }, {
            forceFormData: true,
            preserveScroll: true,
            onError: (errors) => setGalat(errors.foto ?? 'Foto gagal diunggah. Coba lagi.'),
        });
    };

    return (
        <section aria-labelledby="judul-profil" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <div className="flex flex-col gap-4 sm:gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                    <div className="relative shrink-0">
                        <Avatar nama={user.nama} foto={user.foto} className="h-16 w-16 text-xl ring-2 ring-slate-100 sm:h-[72px] sm:w-[72px] sm:text-2xl" />
                        <button
                            type="button"
                            onClick={() => inputRef.current?.click()}
                            aria-label="Ganti foto profil"
                            className="absolute -bottom-1 -right-1 grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition-colors hover:border-blue-300 hover:text-blue-600 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/40 sm:h-8 sm:w-8"
                        >
                            <Svg className="h-4 w-4">
                                <path d="M4 8h3l1.5-2h7L17 8h3v11H4z" />
                                <circle cx="12" cy="13" r="3.2" />
                            </Svg>
                        </button>
                        <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={pilihFoto} className="sr-only" tabIndex={-1} aria-hidden="true" />
                    </div>

                    <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                            <h2 id="judul-profil" className="break-words text-base font-extrabold tracking-tight text-slate-900 sm:text-xl">{user.nama}</h2>
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700" title="Identitas terverifikasi">
                                <Svg className="h-3.5 w-3.5">
                                    <path d="M12 3l2.2 1.7 2.8-.2.9 2.7 2.3 1.6-.9 2.7.9 2.7-2.3 1.6-.9 2.7-2.8-.2L12 21l-2.2-1.7-2.8.2-.9-2.7L3.8 15.2l.9-2.7-.9-2.7 2.3-1.6.9-2.7 2.8.2z" />
                                    <path d="M8.8 12.2l2.3 2.3 4.2-4.6" />
                                </Svg>
                                Akun KTP Valid
                            </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-500">Data identitas terhubung dengan layanan E-Surat desa.</p>
                        {galat && <p role="alert" className="mt-2 inline-block rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700">{galat}</p>}
                    </div>
                </div>

                <dl className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 lg:shrink-0">
                    <div className="min-w-0 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 sm:px-4">
                        <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">NIK</dt>
                        <dd className="mt-0.5 break-all font-mono text-[13px] font-semibold text-slate-900 sm:text-sm">{user.nik || '-'}</dd>
                    </div>
                    <div className="min-w-0 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 sm:px-4">
                        <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">No. KK</dt>
                        <dd className="mt-0.5 break-all font-mono text-[13px] font-semibold text-slate-700 sm:text-sm">{user.no_kk || 'Belum diisi'}</dd>
                    </div>
                </dl>
            </div>
        </section>
    );
}