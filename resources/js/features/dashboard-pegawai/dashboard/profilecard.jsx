import { useEffect, useRef, useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { Briefcase, Camera, Mail, ShieldCheck } from 'lucide-react';
import Avatar from '../../../components/ui/avatar';

const MAKS_BYTE = 2 * 1024 * 1024;
const TIPE_BOLEH = ['image/jpeg', 'image/png', 'image/webp'];

const Baris = ({ ikon: Ikon, label, nilai }) => (
    <div className="flex items-center gap-2 text-[13px]">
        <Ikon className="h-4 w-4 shrink-0 text-[#7C8CA0]" aria-hidden="true" />
        <span className="sr-only">{label}:</span>
        {nilai ? <span className="truncate font-medium text-body">{nilai}</span> : <span className="text-muted" title="Belum diisi">—</span>}
    </div>
);

// Kartu profil pegawai: foto (bisa diganti), nama, jabatan, email, dan status akun.
// Foto disimpan di server lewat POST /dashboard/pegawai/foto.
export default function ProfileCard({ pegawai }) {
    const inputRef = useRef(null);
    const [pratinjau, setPratinjau] = useState(null); // tampil selama mengunggah
    const [mengunggah, setMengunggah] = useState(false);
    const [galat, setGalat] = useState('');
    const aktif = pegawai.status === 'aktif';

    useEffect(() => () => pratinjau && URL.revokeObjectURL(pratinjau), [pratinjau]);

    const pilihFoto = (e) => {
        const file = e.target.files?.[0];
        e.target.value = '';
        if (!file) return;
        if (!TIPE_BOLEH.includes(file.type)) return setGalat('Format foto harus JPG, PNG, atau WebP.');
        if (file.size > MAKS_BYTE) return setGalat('Ukuran foto maksimal 2 MB.');

        setGalat('');
        setPratinjau(URL.createObjectURL(file));
        router.post('/dashboard/pegawai/foto', { foto: file }, {
            forceFormData: true,
            preserveScroll: true,
            onStart: () => setMengunggah(true),
            onError: (errors) => setGalat(errors.foto ?? 'Foto gagal diunggah. Coba lagi.'),
            onFinish: () => {
                setMengunggah(false);
                setPratinjau(null);
            },
        });
    };

    return (
        <section aria-label="Profil pegawai" className="flex flex-col justify-center rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-4">
                    <div className="relative shrink-0">
                        <Avatar nama={pegawai.nama} foto={pratinjau ?? pegawai.foto} className="h-[72px] w-[72px] text-3xl" />
                        <button
                            type="button"
                            onClick={() => inputRef.current?.click()}
                            disabled={mengunggah}
                            aria-label="Ganti foto profil"
                            className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full border border-line bg-white text-body shadow-sm transition-colors hover:text-cta focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary disabled:cursor-wait disabled:opacity-60"
                        >
                            <Camera className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={pilihFoto} className="sr-only" tabIndex={-1} aria-hidden="true" />
                    </div>

                    <div className="min-w-0 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                            <h2 className="truncate text-xl font-bold tracking-[-0.01em] text-navy">{pegawai.nama}</h2>
                            {pegawai.status && (
                                <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${aktif ? 'bg-[#ECFDF3] text-[#15803D]' : 'bg-surface text-body ring-1 ring-line'}`}>
                                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                                    {aktif ? 'Akun Aktif' : 'Akun Nonaktif'}
                                </span>
                            )}
                        </div>
                        <Baris ikon={Briefcase} label="Jabatan" nilai={pegawai.jabatan ?? pegawai.role} />
                        <Baris ikon={Mail} label="Email" nilai={pegawai.email} />
                        {mengunggah && <p role="status" className="text-[13px] font-medium text-muted">Mengunggah foto…</p>}
                        {galat && <p role="alert" className="text-[13px] font-medium text-alert">{galat}</p>}
                    </div>
                </div>

                <Link
                    href="/profile"
                    className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl border border-cta bg-cta px-5 text-sm font-semibold text-white transition-colors hover:border-cta-hover hover:bg-cta-hover focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                    Lihat Profil
                </Link>
            </div>
        </section>
    );
}
