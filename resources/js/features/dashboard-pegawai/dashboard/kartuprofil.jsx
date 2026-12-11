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
        <div className="min-w-0 rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/15 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-2">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-white/70">
                    <Ikon className="h-3.5 w-3.5" aria-hidden="true" />{label}
                </p>
                {aksi}
            </div>
            <div className="mt-1.5 truncate text-sm font-semibold text-white">{children}</div>
        </div>
    );
}

const Kosong = () => <span className="text-white/50" title="Belum diisi">—<span className="sr-only"> belum diisi</span></span>;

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
        <section aria-label="Profil pegawai" className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#14304F] via-[#1D4ED8] to-[#0EA5E9] text-white shadow-lg shadow-blue-900/15">
            <svg viewBox="0 0 400 300" fill="none" stroke="currentColor" className="pointer-events-none absolute -right-24 -top-20 h-[26rem] w-[26rem] text-white opacity-[0.1]" aria-hidden="true">
                {[40, 70, 100, 130, 160].map((r) => <circle key={r} cx="200" cy="150" r={r} strokeWidth="1.2" />)}
            </svg>
            <span className="pointer-events-none absolute -bottom-24 left-1/4 h-56 w-56 rounded-full bg-[#5EEAD4]/25 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden="true" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1.2px)', backgroundSize: '20px 20px' }} />

            <div className="relative space-y-6 p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-white/85">
                        <span className="text-[#FDE68A]">{sapaan()}</span> · {tanggalHariIni()}
                    </p>
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold ring-1 ring-white/20">
                        <span className="relative flex h-2 w-2" aria-hidden="true">
                            <span className="absolute inline-flex h-full w-full rounded-full bg-[#86EFAC] opacity-70 motion-safe:animate-ping" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4ADE80]" />
                        </span>
                        {masukHariIni > 0 ? `${masukHariIni} pengajuan baru hari ini` : 'Belum ada pengajuan baru hari ini'}
                    </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-5">
                    <div className="flex min-w-0 items-center gap-5">
                        <div className="relative shrink-0">
                            <Avatar nama={pegawai.nama} foto={pratinjau ?? pegawai.foto} className="h-24 w-24 text-3xl ring-4 ring-white/30" />
                            {mengunggah && (
                                <span className="absolute inset-0 grid place-items-center rounded-full bg-navy/55" aria-hidden="true">
                                    <LoaderCircle className="h-7 w-7 animate-spin" />
                                </span>
                            )}
                            <button
                                type="button"
                                onClick={() => inputRef.current?.click()}
                                disabled={mengunggah}
                                aria-label="Ganti foto profil"
                                className="absolute -bottom-1 -right-1 grid h-9 w-9 place-items-center rounded-full bg-white text-cta shadow-md transition-transform hover:scale-110 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-white/70 disabled:cursor-wait disabled:opacity-60"
                            >
                                <Camera className="h-[18px] w-[18px]" aria-hidden="true" />
                            </button>
                            <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={pilihFoto} className="sr-only" tabIndex={-1} aria-hidden="true" />
                        </div>

                        <div className="min-w-0">
                            <h2 className="truncate text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl">{pegawai.nama}</h2>
                            <div className="mt-2 flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold ring-1 ring-white/20">
                                    <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />{pegawai.jabatan ?? pegawai.role}
                                </span>
                                {pegawai.status && (
                                    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${aktif ? 'bg-[#DCFCE7] text-[#166534]' : 'bg-white/15 text-white ring-1 ring-white/20'}`}>
                                        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />{aktif ? 'Akun Aktif' : 'Akun Nonaktif'}
                                    </span>
                                )}
                            </div>
                            <p role="status" className="mt-2 text-xs text-white/80 empty:hidden">{mengunggah ? 'Mengunggah foto…' : ''}</p>
                            {galat && <p role="alert" className="mt-2 inline-block rounded-lg bg-[#FEE2E2] px-2.5 py-1 text-xs font-semibold text-[#991B1B]">{galat}</p>}
                        </div>
                    </div>

                    <Link href="/profile" className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-cta shadow-sm transition-colors hover:bg-[#EFF6FF] focus:outline-none focus-visible:ring-[3px] focus-visible:ring-white/70">
                        Lihat Profil<ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                </div>

                <dl className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    <Data
                        ikon={IdCard}
                        label="NIK"
                        aksi={pegawai.nik && (
                            <button type="button" onClick={() => setLihatNik((v) => !v)} aria-pressed={lihatNik} aria-label={lihatNik ? 'Sembunyikan NIK' : 'Tampilkan NIK'} className="grid h-6 w-6 place-items-center rounded-md text-white/80 hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70">
                                {lihatNik ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                            </button>
                        )}
                    >
                        {pegawai.nik ? <span className="font-mono tracking-wider">{formatNik(pegawai.nik, lihatNik)}</span> : <Kosong />}
                    </Data>
                    <Data ikon={Phone} label="Nomor HP">{pegawai.no_hp || <Kosong />}</Data>
                    <Data ikon={Mail} label="Email">{pegawai.email || <Kosong />}</Data>
                    <Data ikon={CalendarDays} label="Bergabung sejak">{pegawai.bergabung ? tanggalIndo(pegawai.bergabung) : <Kosong />}</Data>
                </dl>
            </div>
        </section>
    );
}
