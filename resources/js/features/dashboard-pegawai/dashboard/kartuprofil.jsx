import { useEffect, useRef, useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { ArrowRight, Briefcase, CalendarDays, Camera, Eye, EyeOff, IdCard, LoaderCircle, Mail, Phone, ShieldCheck } from 'lucide-react';
import Avatar from '../../../components/ui/avatar';
import { sapaan, tanggalHariIni, tanggalIndo } from '../shared/format';

const MAKS_BYTE = 2 * 1024 * 1024;
const TIPE_BOLEH = ['image/jpeg', 'image/png', 'image/webp'];

// "3204012345670001" menjadi "3204 •••• •••• 0001"; angka tengahnya baru terlihat setelah tombol mata ditekan.
function formatNik(nik, tampil) {
    const bagian = String(nik).replace(/\s/g, '').match(/.{1,4}/g) ?? [];
    if (tampil) return bagian.join(' ');
    return bagian.map((b, i) => (i === 0 || i === bagian.length - 1 ? b : '••••')).join(' ');
}

function Data({ ikon: Ikon, label, children, aksi }) {
    return (
        <div className="min-w-0 bg-slate-50/80 px-3.5 py-2.5 sm:px-4">
            <div className="flex min-h-5 items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <Ikon className="h-3 w-3 shrink-0 text-blue-600" aria-hidden="true" />
                    <span className="truncate">{label}</span>
                </p>
                {aksi}
            </div>
            <div className="mt-0.5 truncate text-xs font-semibold text-slate-800 sm:text-[13px]">{children}</div>
        </div>
    );
}

const Kosong = () => <span className="text-slate-400" title="Belum diisi">—<span className="sr-only"> belum diisi</span></span>;

// Kartu profil pegawai di puncak dashboard: foto (bisa diganti), nama, jabatan, status akun, dan data diri
// (NIK tersamar, nomor HP, email, tanggal bergabung). Foto disimpan lewat POST /dashboard/pegawai/foto.
export default function KartuProfil({ pegawai, masukHariIni = 0 }) {
    const inputRef = useRef(null);
    const [pratinjau, setPratinjau] = useState(null);
    const [mengunggah, setMengunggah] = useState(false);
    const [galat, setGalat] = useState('');
    const [lihatNik, setLihatNik] = useState(false);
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
        <section aria-label="Profil pegawai" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col gap-3.5 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:p-5">
                <div className="flex min-w-0 items-center gap-3.5">
                    <div className="relative shrink-0">
                        <Avatar nama={pegawai.nama} foto={pratinjau ?? pegawai.foto} className="h-14 w-14 text-lg ring-2 ring-slate-100 sm:h-16 sm:w-16 sm:text-xl" />
                        {mengunggah && (
                            <span className="absolute inset-0 grid place-items-center rounded-full bg-slate-900/50 text-white" aria-hidden="true">
                                <LoaderCircle className="h-5 w-5 animate-spin" />
                            </span>
                        )}
                        <button
                            type="button"
                            onClick={() => inputRef.current?.click()}
                            disabled={mengunggah}
                            aria-label="Ganti foto profil"
                            title="Ganti foto profil"
                            className="absolute -bottom-1 -right-1 grid h-7 w-7 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-xs transition-colors hover:border-blue-300 hover:text-blue-600 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/40 disabled:cursor-wait disabled:opacity-60"
                        >
                            <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={pilihFoto} className="sr-only" tabIndex={-1} aria-hidden="true" />
                    </div>

                    <div className="min-w-0">
                        <p className="text-[11px] font-medium text-slate-500">
                            <span className="font-semibold text-slate-700">{sapaan()}</span> · {tanggalHariIni()}
                        </p>
                        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                            <h2 className="truncate text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">{pegawai.nama}</h2>
                            <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10.5px] font-semibold text-blue-700">
                                <Briefcase className="h-3 w-3 shrink-0" aria-hidden="true" />
                                <span className="truncate">{pegawai.jabatan ?? pegawai.role}</span>
                            </span>
                            {pegawai.status && (
                                <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${aktif ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-slate-200 bg-slate-100 text-slate-600'}`}>
                                    <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden="true" />{aktif ? 'Aktif' : 'Nonaktif'}
                                </span>
                            )}
                        </div>
                        <p role="status" className="mt-1 text-xs text-slate-500 empty:hidden">{mengunggah ? 'Mengunggah foto…' : ''}</p>
                        {galat && <p role="alert" className="mt-1 inline-block rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700">{galat}</p>}
                    </div>
                </div>

                <div className="flex flex-col gap-2 sm:shrink-0 sm:flex-row sm:items-center">
                    <span className="inline-flex h-9 items-center justify-center gap-2 rounded-xl border border-blue-100 bg-blue-50/70 px-3 text-[11px] font-semibold text-blue-700 sm:justify-start">
                        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70 motion-safe:animate-ping" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                        </span>
                        <span className="tabular-nums">{masukHariIni > 0 ? `${masukHariIni} baru hari ini` : 'Belum ada masuk hari ini'}</span>
                    </span>
                    <Link href="/profile" className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/40 sm:h-9 sm:w-auto">
                        Lihat Profil<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                </div>
            </div>

            <dl className="grid grid-cols-1 gap-px border-t border-slate-100 bg-slate-100 min-[480px]:grid-cols-2 xl:grid-cols-4">
                <Data
                    ikon={IdCard}
                    label="NIK"
                    aksi={pegawai.nik && (
                        <button type="button" onClick={() => setLihatNik((v) => !v)} aria-pressed={lihatNik} aria-label={lihatNik ? 'Sembunyikan NIK' : 'Tampilkan NIK'} title={lihatNik ? 'Sembunyikan NIK' : 'Tampilkan NIK'} className="grid h-6 w-6 place-items-center rounded-md text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40">
                            {lihatNik ? <EyeOff className="h-3.5 w-3.5" aria-hidden="true" /> : <Eye className="h-3.5 w-3.5" aria-hidden="true" />}
                        </button>
                    )}
                >
                    {pegawai.nik ? <span className="font-mono tracking-wider">{formatNik(pegawai.nik, lihatNik)}</span> : <Kosong />}
                </Data>
                <Data ikon={Phone} label="Nomor HP">{pegawai.no_hp ? <span className="font-mono">{pegawai.no_hp}</span> : <Kosong />}</Data>
                <Data ikon={Mail} label="Email">{pegawai.email || <Kosong />}</Data>
                <Data ikon={CalendarDays} label="Bergabung sejak">{pegawai.bergabung ? tanggalIndo(pegawai.bergabung) : <Kosong />}</Data>
            </dl>
        </section>
    );
}
