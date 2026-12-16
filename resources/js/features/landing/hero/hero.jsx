import { useState } from 'react';
import {
    FileSearch, Scale, ClipboardList, ArrowRight, Search, MailCheck,
    Inbox, ShieldCheck, Cog, BadgeCheck, LifeBuoy, Lock, Check,
} from 'lucide-react';
import { HeroBackdrop } from '../../../components/ui/backdrops';

const BENEFITS = [
    { label: 'Analisis dokumen', icon: FileSearch },
    { label: 'Perbandingan harga', icon: Scale },
    { label: 'Laporan ringkas', icon: ClipboardList },
];

const STEPS = [
    { title: 'Diterima', desc: 'Pengajuan sudah masuk ke sistem desa', icon: Inbox },
    { title: 'Verifikasi', desc: 'Petugas sedang memeriksa kelengkapan berkas', icon: ShieldCheck },
    { title: 'Diproses', desc: 'Surat sedang disusun dan ditandatangani', icon: Cog },
    { title: 'Selesai', desc: 'Surat siap diambil atau diunduh', icon: BadgeCheck },
];

const btnPrimary =
    'inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-cta bg-cta px-5 text-sm font-semibold text-white transition-colors hover:border-cta-hover hover:bg-cta-hover focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2';

const btnSecondary =
    'inline-flex h-11 items-center justify-center rounded-xl border border-line bg-white px-5 text-sm font-semibold text-navy transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2';

const inputClass =
    'h-10 w-full min-w-0 rounded-xl border border-line bg-surface px-3.5 text-[13px] text-navy placeholder:text-body/70 transition focus:border-primary focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-primary/25';

function TrackCard() {
    const [sessionCode, setSessionCode] = useState('');
    const [nik4, setNik4] = useState('');
    const [error, setError] = useState('');
    const [checkedCode, setCheckedCode] = useState('');
    const [hasil, setHasil] = useState(null);
    const [memuat, setMemuat] = useState(false);
    const activeStep = hasil ? hasil.tahap : 1; // 1 = contoh tampilan sebelum dicari

    const handleCheck = async (e) => {
        e.preventDefault();
        if (!sessionCode.trim() || !/^\d{4}$/.test(nik4)) {
            setError('Isi nomor permohonan dan 4 digit terakhir NIK.');
            return;
        }
        setError('');
        setMemuat(true);
        try {
            const res = await fetch(`/lacak?kode=${encodeURIComponent(sessionCode.trim())}&nik=${nik4}`, {
                headers: { Accept: 'application/json' },
            });
            if (res.status === 429) throw new Error('Terlalu banyak percobaan. Coba lagi sebentar lagi.');
            if (!res.ok) throw new Error('Data tidak ditemukan. Periksa nomor dan 4 digit NIK Anda.');
            setHasil(await res.json());
            setCheckedCode(sessionCode.trim().toUpperCase());
        } catch (err) {
            setHasil(null);
            setCheckedCode('');
            setError(err.message);
        } finally {
            setMemuat(false);
        }
    };

    return (
        <section
            id="lacak-berkas"
            aria-labelledby="lacak-title"
            className="relative flex w-full max-w-[480px] flex-col rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.16),0_1px_3px_rgba(15,23,42,0.06)]"
        >
            <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D5E5F4] bg-soft px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-navy">
                    <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary-dark" />
                    </span>
                    Live track
                </span>

                <div className="flex items-center gap-2">
                    <h2 id="lacak-title" className="text-right text-sm font-bold leading-tight tracking-[-0.01em] text-navy">
                        Lacak Pengajuan Surat
                    </h2>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-soft text-primary-dark" aria-hidden="true">
                        <MailCheck className="h-4 w-4" strokeWidth={1.9} />
                    </span>
                </div>
            </div>

            <form onSubmit={handleCheck} className="mt-4" noValidate>
                <label htmlFor="kode-sesi" className="block text-[10px] font-bold uppercase tracking-[0.08em] text-body">
                    Nomor Permohonan
                </label>
                <div className="mt-1.5 flex items-center gap-2">
                    <input
                        id="kode-sesi"
                        type="text"
                        value={sessionCode}
                        onChange={(e) => {
                            setSessionCode(e.target.value);
                            if (error) setError('');
                        }}
                        placeholder="Contoh: PS-261213101530-12"
                        autoComplete="off"
                        aria-invalid={error ? 'true' : 'false'}
                        aria-describedby={error ? 'kode-error' : undefined}
                        className={inputClass}
                    />
                    <button
                        type="submit"
                        disabled={memuat}
                        aria-label="Cari pengajuan"
                        className="inline-flex h-10 w-12 shrink-0 items-center justify-center rounded-xl border border-cta bg-cta text-white transition-colors hover:border-cta-hover hover:bg-cta-hover focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-60"
                    >
                        <Search className="h-5 w-5" aria-hidden="true" />
                    </button>
                </div>

                <label htmlFor="nik-4" className="mt-3 block text-[10px] font-bold uppercase tracking-[0.08em] text-body">
                    4 Digit Terakhir NIK Pemohon
                </label>
                <input
                    id="nik-4"
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={nik4}
                    onChange={(e) => {
                        setNik4(e.target.value.replace(/\D/g, ''));
                        if (error) setError('');
                    }}
                    placeholder="Contoh: 0001"
                    autoComplete="off"
                    className={`${inputClass} mt-1.5`}
                />

                {error && (
                    <p id="kode-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                        {error}
                    </p>
                )}
            </form>

            {/* Pemisah */}
            <div className="my-4 h-px w-full bg-gradient-to-r from-transparent via-line to-transparent" aria-hidden="true" />

            {/* Tahapan (horizontal, ringkas) */}
            <div className="flex items-center justify-between gap-3">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.08em] text-body">Tahapan Pengajuan</h3>
                <span className="max-w-[55%] truncate rounded-full border border-[#D5E5F4] bg-soft px-2.5 py-1 text-[10px] font-bold text-navy">
                    {checkedCode || 'Contoh tampilan'}
                </span>
            </div>

            <ol className="mt-3 grid grid-cols-4">
                {STEPS.map(({ title, icon: Icon }, i) => {
                    const done = i < activeStep;
                    const current = i === activeStep;
                    const last = i === STEPS.length - 1;
                    return (
                        <li key={title} className="relative flex flex-col items-center text-center">
                            {!last && (
                                <span
                                    aria-hidden="true"
                                    className={`absolute left-1/2 top-[15px] h-px w-full ${done ? 'bg-primary' : 'bg-line'}`}
                                />
                            )}
                            <span
                                aria-hidden="true"
                                className={`relative grid h-8 w-8 place-items-center rounded-[10px] border transition-colors ${
                                    done
                                        ? 'border-primary-dark bg-primary-dark text-white'
                                        : current
                                        ? 'border-primary bg-soft text-primary-dark ring-4 ring-primary/15'
                                        : 'border-line bg-surface text-body/60'
                                }`}
                            >
                                {done ? <Check className="h-4 w-4" strokeWidth={2.4} /> : <Icon className="h-4 w-4" strokeWidth={1.9} />}
                            </span>
                            <p className={`mt-1.5 text-[11px] font-bold leading-tight ${done || current ? 'text-navy' : 'text-body/70'}`}>
                                {title}
                            </p>
                        </li>
                    );
                })}
            </ol>

            {/* Keterangan tahap aktif */}
            <p className="mt-3 rounded-xl border border-line bg-surface px-3 py-2 text-xs leading-snug text-body" aria-live="polite">
                {hasil ? (
                    <>
                        <span className="font-bold text-navy">{hasil.jenis}</span> · diajukan {hasil.tanggal}.{' '}
                        {hasil.status === 'ditolak'
                            ? 'Permohonan ditolak. Hubungi kantor desa untuk penjelasan.'
                            : hasil.status === 'perbaikan'
                            ? 'Berkas perlu diperbaiki. Buka dashboard untuk melihat catatannya.'
                            : `${STEPS[activeStep].desc}.`}
                    </>
                ) : (
                    <>
                        <span className="font-bold text-navy">{STEPS[activeStep].title}:</span> {STEPS[activeStep].desc}
                    </>
                )}
            </p>

            {/* Footer */}
            <div className="mt-3 flex items-center justify-between gap-3">
                <p className="flex items-center gap-1.5 text-[11px] text-body">
                    <Lock className="h-3 w-3 text-primary-dark" aria-hidden="true" />
                    Hanya status yang ditampilkan, tanpa data pribadi
                </p>
                <a
                    href="#faq"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-navy transition-colors hover:text-primary-dark focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary"
                >
                    <LifeBuoy className="h-3.5 w-3.5" aria-hidden="true" />
                    Bantuan
                </a>
            </div>
        </section>
    );
}

export default function Hero() {
    return (
        <section aria-label="Beranda" className="relative overflow-hidden border-b border-slate-200/80 bg-slate-50">
            <HeroBackdrop />

            <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
                {/* Kolom kiri */}
                <div className="min-w-0 lg:col-span-7">
                    <div className="hero-in inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5" style={{ '--d': '100ms' }}>
                        <span className="h-[6px] w-[6px] rounded-full bg-blue-600" aria-hidden="true" />
                        <span className="text-[11px] font-bold tracking-[0.06em] text-blue-800">TRANSPARANSI ANGGARAN PUBLIK</span>
                    </div>

                    <h1 className="hero-in mt-5 text-balance text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-[54px]" style={{ '--d': '220ms' }}>
                        Mengawal <span className="text-blue-600">Anggaran</span>, Membangun{' '}
                        <span className="text-blue-600">Transparansi.</span>
                    </h1>

                    <p className="hero-in mt-5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base lg:text-lg" style={{ '--d': '340ms' }}>
                        Periksa kewajaran anggaran proyek publik, pahami rincian biaya, dan dorong transparansi dengan analisis yang lebih mudah.
                    </p>

                    <div className="hero-in mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={{ '--d': '460ms' }}>
                        <a href="#layanan-surat" className={`${btnPrimary} w-full sm:w-auto`}>
                            Ajukan Surat Mandiri
                            <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                        </a>
                        <a href="#transparansi-anggaran" className={`${btnSecondary} w-full sm:w-auto`}>
                            Transparansi Dana Desa
                        </a>
                    </div>

                    {/* 3 fitur dalam satu baris */}
                    <ul className="hero-in mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-200/80 pt-6" style={{ '--d': '580ms' }}>
                        {BENEFITS.map(({ label, icon: Icon }) => (
                            <li key={label} className="flex shrink-0 items-center gap-2">
                                <span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-50 text-blue-600" aria-hidden="true">
                                    <Icon className="h-4 w-4" strokeWidth={1.9} />
                                </span>
                                <span className="whitespace-nowrap text-xs font-semibold text-slate-700 sm:text-[13px]">{label}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Kolom kanan: form lacak pengajuan surat */}
                <div className="hero-in relative flex min-w-0 justify-center lg:col-span-5 lg:justify-end" style={{ '--d': '300ms' }}>
                    <TrackCard />
                </div>
            </div>
        </section>
    );
}