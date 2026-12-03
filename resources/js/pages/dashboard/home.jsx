import { useEffect, useRef, useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import DashboardNavbar from '../../components/dashboard/dashboardnavbar';

/* ------------------------------------------------------------------ *
 * Dashboard warga (tampilan saja).
 * Data asli nanti dikirim server lewat props:
 *   props.auth.user -> { nama, nik, no_kk }
 *   props.surat     -> [{ kode, nama, keperluan, tanggal: 'YYYY-MM-DD', status }]
 * status: 'diajukan' | 'diverifikasi' | 'ttd' | 'terbit'
 * Selama belum ada, data contoh di bawah dipakai agar tampilan terlihat.
 * ------------------------------------------------------------------ */

const PENGGUNA_CONTOH = { nama: 'Ahmad Fauzi', nik: '3300000000000001', no_kk: '3300000000000002' };

const SURAT_CONTOH = [
    { kode: 'SKTM-2026-0142', nama: 'Surat Keterangan Tidak Mampu (SKTM)', keperluan: 'Pengajuan beasiswa anak', tanggal: '2026-11-28', status: 'ttd' },
    { kode: 'SKD-2026-0138', nama: 'Surat Keterangan Domisili', keperluan: 'Syarat pembukaan rekening bank', tanggal: '2026-11-25', status: 'diverifikasi' },
    { kode: 'SKU-2026-0127', nama: 'Surat Keterangan Usaha', keperluan: 'Pengajuan kredit usaha rakyat', tanggal: '2026-11-22', status: 'diajukan' },
    { kode: 'SP-2026-0111', nama: 'Surat Pengantar KTP-el', keperluan: 'Perpanjangan KTP', tanggal: '2026-11-10', status: 'terbit' },
    { kode: 'SKCK-2026-0098', nama: 'Surat Pengantar SKCK', keperluan: 'Melamar pekerjaan', tanggal: '2026-10-30', status: 'terbit' },
];

const TAHAPAN = [
    { id: 'diajukan', label: 'Diajukan' },
    { id: 'diverifikasi', label: 'Diverifikasi' },
    { id: 'ttd', label: 'TTD Digital' },
    { id: 'terbit', label: 'Terbit' },
];

const STATUS = {
    diajukan: { label: 'Diajukan', kelas: 'bg-[#FFF7E6] text-[#9A5B00] ring-[#F6DDA8]' },
    diverifikasi: { label: 'Diverifikasi', kelas: 'bg-[#EAF2FF] text-[#1D4ED8] ring-[#C7DAFB]' },
    ttd: { label: 'Menunggu TTD Digital', kelas: 'bg-[#F1ECFE] text-[#5B33C4] ring-[#D9CCFA]' },
    terbit: { label: 'Terbit', kelas: 'bg-[#ECFDF3] text-[#15803D] ring-[#BFE8CF]' },
};

const tanggalIndo = (iso) =>
    new Date(`${iso}T00:00:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

const Svg = ({ className = 'h-5 w-5', children }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {children}
    </svg>
);

/* ---------------------------- Kartu profil ---------------------------- */

function KartuProfil({ user }) {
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

/* ------------------------------ Ringkasan ----------------------------- */

function KartuRingkasan({ nilai, label, keterangan, ikon, warna, aktif, onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={aktif}
            className={`group flex w-full items-center gap-4 rounded-2xl border bg-white p-5 text-left shadow-sm transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${
                aktif ? 'border-cta ring-1 ring-cta' : 'border-[#E2E8F0] hover:border-primary'
            }`}
        >
            <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${warna}`}>{ikon}</span>
            <span className="min-w-0">
                <span className="block text-3xl font-bold leading-none tracking-[-0.02em] text-navy">{nilai}</span>
                <span className="mt-1.5 block text-sm font-semibold text-navy">{label}</span>
                <span className="block text-xs text-muted">{keterangan}</span>
            </span>
        </button>
    );
}

/* ---------------------------- Dokumen surat --------------------------- */

function Tahapan({ status }) {
    const indeks = TAHAPAN.findIndex((t) => t.id === status);

    return (
        <ol className="mt-4 grid grid-cols-4 border-t border-[#E2E8F0] pt-4" aria-label="Tahapan proses surat">
            {TAHAPAN.map((t, i) => {
                const selesai = i < indeks || (status === 'terbit' && i === indeks);
                const sekarang = i === indeks && status !== 'terbit';
                return (
                    <li key={t.id} aria-current={sekarang ? 'step' : undefined} className="relative flex flex-col items-center text-center">
                        {i > 0 && (
                            <span aria-hidden="true" className={`absolute right-1/2 top-[11px] h-0.5 w-full ${i <= indeks ? 'bg-cta' : 'bg-[#E2E8F0]'}`} />
                        )}
                        <span
                            className={`relative z-10 grid h-6 w-6 place-items-center rounded-full border-2 text-[10px] font-bold ${
                                selesai
                                    ? 'border-cta bg-cta text-white'
                                    : sekarang
                                      ? 'border-cta bg-white text-cta ring-4 ring-cta/15'
                                      : 'border-[#CBD5E1] bg-white text-[#94A3B8]'
                            }`}
                        >
                            {selesai ? <Svg className="h-3 w-3"><path d="M5 12.5l4.5 4.5L19 7.5" strokeWidth="3" /></Svg> : i + 1}
                        </span>
                        <span className={`mt-1.5 text-[11px] leading-tight sm:text-xs ${selesai || sekarang ? 'font-semibold text-navy' : 'text-muted'}`}>{t.label}</span>
                    </li>
                );
            })}
        </ol>
    );
}

function ItemSurat({ surat }) {
    const st = STATUS[surat.status];
    const terbit = surat.status === 'terbit';

    return (
        <li className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                <div className="min-w-0">
                    <p className="font-mono text-xs font-semibold text-cta">{surat.kode}</p>
                    <h3 className="mt-1 text-[15px] font-bold text-navy">{surat.nama}</h3>
                </div>
                <span className={`inline-flex shrink-0 items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ${st.kelas}`}>{st.label}</span>
            </div>

            <dl className="mt-3 grid gap-x-6 gap-y-1 text-[13px] sm:grid-cols-2">
                <div className="flex gap-2">
                    <dt className="shrink-0 text-muted">Keperluan</dt>
                    <dd className="font-medium text-body">{surat.keperluan}</dd>
                </div>
                <div className="flex gap-2">
                    <dt className="shrink-0 text-muted">Tanggal</dt>
                    <dd className="font-medium text-body">{tanggalIndo(surat.tanggal)}</dd>
                </div>
            </dl>

            <Tahapan status={surat.status} />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-muted">
                    {terbit ? 'Surat sudah terbit dan siap diunduh.' : 'Unduhan tersedia setelah surat terbit.'}
                </p>
                {terbit ? (
                    // TODO(backend): sambungkan ke rute unduh berkas PDF surat.
                    <a
                        href={`/surat/${surat.kode}/unduh`}
                        download
                        className="inline-flex h-10 items-center gap-2 rounded-xl border border-cta bg-cta px-4 text-sm font-semibold text-white transition-colors hover:border-cta-hover hover:bg-cta-hover focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                        <Svg className="h-4 w-4"><path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 20h14" /></Svg>
                        Unduh Surat
                    </a>
                ) : (
                    <button type="button" disabled className="inline-flex h-10 cursor-not-allowed items-center gap-2 rounded-xl border border-[#E2E8F0] bg-surface px-4 text-sm font-semibold text-[#94A3B8]">
                        <Svg className="h-4 w-4"><path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 20h14" /></Svg>
                        Unduh Surat
                    </button>
                )}
            </div>
        </li>
    );
}

/* -------------------------------- Halaman ------------------------------ */

export default function DashboardHome() {
    const { props } = usePage();
    const user = props.auth?.user ? { nik: '', no_kk: '', ...props.auth.user } : PENGGUNA_CONTOH;
    const daftar = Array.isArray(props.surat) ? props.surat : SURAT_CONTOH;

    const [saring, setSaring] = useState('semua');

    const diproses = daftar.filter((s) => s.status !== 'terbit').length;
    const selesai = daftar.length - diproses;
    const tampil = daftar.filter((s) => (saring === 'proses' ? s.status !== 'terbit' : saring === 'selesai' ? s.status === 'terbit' : true));
    const alih = (nilai) => setSaring((now) => (now === nilai ? 'semua' : nilai));

    return (
        <>
            <Head title="Dashboard - Praja Hub" />
            <DashboardNavbar halaman="dashboard" />

            <main className="min-h-[calc(100dvh-56px)] bg-[#F8FAFC]">
                <div className="mx-auto max-w-5xl space-y-5 px-4 py-8 sm:px-6">
                    <KartuProfil user={user} />

                    <section aria-label="Ringkasan permohonan" className="grid gap-4 sm:grid-cols-3">
                        <KartuRingkasan
                            nilai={daftar.length}
                            label="Permohonan Aktif"
                            keterangan="Seluruh permohonan Anda"
                            warna="bg-[#EAF2FF] text-cta"
                            aktif={saring === 'semua'}
                            onClick={() => setSaring('semua')}
                            ikon={<Svg><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></Svg>}
                        />
                        <KartuRingkasan
                            nilai={diproses}
                            label="Sedang Diproses"
                            keterangan="Menunggu verifikasi atau TTD"
                            warna="bg-[#FFF7E6] text-[#9A5B00]"
                            aktif={saring === 'proses'}
                            onClick={() => alih('proses')}
                            ikon={<Svg><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></Svg>}
                        />
                        <KartuRingkasan
                            nilai={selesai}
                            label="Telah Selesai"
                            keterangan="Surat sudah terbit"
                            warna="bg-[#ECFDF3] text-[#15803D]"
                            aktif={saring === 'selesai'}
                            onClick={() => alih('selesai')}
                            ikon={<Svg><circle cx="12" cy="12" r="8.5" /><path d="M8.5 12.3l2.4 2.4 4.6-5" /></Svg>}
                        />
                    </section>

                    <section aria-labelledby="judul-dokumen">
                        <div className="mb-3 flex items-baseline justify-between gap-3">
                            <h2 id="judul-dokumen" className="text-lg font-bold text-navy">Dokumen Surat Anda</h2>
                            <span className="text-[13px] text-muted">{tampil.length} dokumen</span>
                        </div>

                        {tampil.length ? (
                            <ul className="space-y-3">
                                {tampil.map((s) => (
                                    <ItemSurat key={s.kode} surat={s} />
                                ))}
                            </ul>
                        ) : (
                            <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white p-8 text-center text-sm text-muted">
                                Belum ada dokumen pada kategori ini.
                            </div>
                        )}
                    </section>
                </div>
            </main>
        </>
    );
}