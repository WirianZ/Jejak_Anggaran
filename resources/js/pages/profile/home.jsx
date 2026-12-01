import { useEffect, useRef, useState } from 'react';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import DashboardNavbar from '../../components/dashboard/dashboardnavbar';
import { PasswordField, TextField, submitClass } from '../../components/auth/field';

// Hanya untuk tampilan: dipakai bila server belum mengirim data pengguna (props.auth.user).
const CONTOH_PENGGUNA = {
    nama: 'Ahmad Fauzi',
    nik: '3300000000000001',
    nohp: '081234567890',
    email: 'warga@prajahub.id',
    alamat: 'Dusun Karangenyar RT 03 / RW 02, Desa Sukamaju',
    desa: 'Desa Sukamaju',
};

const Svg = ({ className = 'h-5 w-5', children }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {children}
    </svg>
);

const Badge = ({ children, className }) => (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${className}`}>{children}</span>
);

function Kartu({ ikon, judul, deskripsi, children }) {
    return (
        <section className="rounded-3xl border border-line bg-white p-6 sm:p-7">
            <div className="flex items-start gap-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-soft text-primary-dark">{ikon}</span>
                <div>
                    <h2 className="text-base font-bold text-navy">{judul}</h2>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted">{deskripsi}</p>
                </div>
            </div>
            <div className="mt-6 border-t border-line pt-6">{children}</div>
        </section>
    );
}

const tombolBiru =
    'inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-cta bg-cta px-5 text-sm font-semibold text-white transition-colors hover:border-cta-hover hover:bg-cta-hover focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60';

const Simpan = () => (
    <Svg className="h-4 w-4">
        <path d="M5 4h11l3 3v13H5z" />
        <path d="M8 4v5h7V4M8 20v-6h8v6" />
    </Svg>
);

function Tersimpan({ tampil }) {
    return (
        <span role="status" className={`text-[13px] font-semibold text-[#15803D] transition-opacity ${tampil ? 'opacity-100' : 'opacity-0'}`}>
            {tampil ? 'Perubahan disimpan.' : ''}
        </span>
    );
}

function FormProfil({ user }) {
    const { data, setData, put, processing, errors, recentlySuccessful } = useForm({
        nama: user.nama,
        nohp: user.nohp,
        email: user.email ?? '',
        alamat: user.alamat ?? '',
    });

    return (
        <Kartu
            ikon={<Svg><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></Svg>}
            judul="Informasi Profil & Kependudukan"
            deskripsi={`Perbarui kontak aktif dan domisili Anda untuk sinkronisasi E-Surat resmi ${user.desa}.`}
        >
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    put('/profile', { preserveScroll: true });
                }}
                noValidate
                className="space-y-4"
            >
                <TextField
                    id="nik"
                    label="Nomor Induk Kependudukan (NIK)"
                    icon="id"
                    readOnly
                    value={user.nik}
                    className="font-mono"
                    hint="NIK terikat dengan data kependudukan desa dan tidak dapat diubah secara mandiri."
                    aside={<Badge className="bg-surface text-muted ring-1 ring-line">Terkunci Permanen</Badge>}
                />

                <TextField
                    id="nama"
                    label="Nama Lengkap (Sesuai KTP)"
                    icon="user"
                    autoComplete="name"
                    maxLength={100}
                    value={data.nama}
                    onChange={(e) => setData('nama', e.target.value)}
                    error={errors.nama}
                />

                <div className="grid gap-4 sm:grid-cols-2">
                    <TextField
                        id="nohp"
                        label="No. WhatsApp / HP Aktif"
                        icon="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={data.nohp}
                        onChange={(e) => setData('nohp', e.target.value)}
                        error={errors.nohp}
                    />
                    <TextField
                        id="email"
                        label="Alamat Email"
                        icon="mail"
                        type="email"
                        autoComplete="email"
                        placeholder="nama@email.com"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        error={errors.email}
                        aside={<span className="text-xs text-muted">Opsional</span>}
                    />
                </div>

                <TextField
                    id="alamat"
                    label="Alamat Domisili (RT/RW / Dusun)"
                    icon="pin"
                    autoComplete="street-address"
                    value={data.alamat}
                    onChange={(e) => setData('alamat', e.target.value)}
                    error={errors.alamat}
                />

                <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button type="submit" disabled={processing} className={tombolBiru}>
                        <Simpan />
                        {processing ? 'Menyimpan…' : 'Simpan Perubahan Profil'}
                    </button>
                    <Tersimpan tampil={recentlySuccessful} />
                </div>
            </form>
        </Kartu>
    );
}

function FormSandi() {
    const { data, setData, put, processing, errors, reset, recentlySuccessful } = useForm({
        password_lama: '',
        password: '',
        password_confirmation: '',
    });

    return (
        <Kartu
            ikon={<Svg><circle cx="8" cy="15" r="4" /><path d="M11 12l8-8M16 7l2.5 2.5M14 9l2 2" /></Svg>}
            judul="Perbarui Kata Sandi Akun"
            deskripsi="Gunakan kombinasi kata sandi yang kuat untuk menjaga keamanan akun dan berkas dinas Anda."
        >
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    put('/profile/password', { preserveScroll: true, onSuccess: () => reset() });
                }}
                noValidate
                className="space-y-4"
            >
                <PasswordField
                    id="password_lama"
                    label="Kata Sandi Lama"
                    autoComplete="current-password"
                    placeholder="Masukkan kata sandi lama Anda"
                    value={data.password_lama}
                    onChange={(e) => setData('password_lama', e.target.value)}
                    error={errors.password_lama}
                />
                <PasswordField
                    id="password"
                    label="Kata Sandi Baru"
                    icon="key"
                    autoComplete="new-password"
                    placeholder="Kombinasi huruf, angka, atau simbol"
                    aside={<span className="text-xs text-muted">Minimal 8 karakter</span>}
                    value={data.password}
                    onChange={(e) => setData('password', e.target.value)}
                    error={errors.password}
                />
                <PasswordField
                    id="password_confirmation"
                    label="Konfirmasi Kata Sandi Baru"
                    icon="key"
                    autoComplete="new-password"
                    placeholder="Ketik ulang kata sandi baru Anda"
                    value={data.password_confirmation}
                    onChange={(e) => setData('password_confirmation', e.target.value)}
                    error={errors.password_confirmation}
                />

                <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button type="submit" disabled={processing} className={tombolBiru}>
                        <Simpan />
                        {processing ? 'Memproses…' : 'Perbarui Kata Sandi'}
                    </button>
                    <Tersimpan tampil={recentlySuccessful} />
                </div>
            </form>
        </Kartu>
    );
}

function ZonaBahaya() {
    const ref = useRef(null);
    const [proses, setProses] = useState(false);

    return (
        <section className="rounded-3xl border border-[#F3CBD1] bg-[#FDF3F4] p-6 sm:p-7">
            <div className="flex items-start gap-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#FADDE1] text-alert">
                    <Svg><path d="M12 4l9 16H3z" /><path d="M12 10v4M12 17.2v.1" /></Svg>
                </span>
                <div>
                    <h2 className="text-base font-bold text-[#7F2A36]">Zona Bahaya: Penonaktifan & Penghapusan Akun</h2>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#8C4A53]">
                        Setelah akun dihapus, seluruh data identitas dan akses menuju E-Surat Anda akan dihapus secara permanen dari server desa. Tindakan ini tidak dapat dibatalkan.
                    </p>
                </div>
            </div>

            <button
                type="button"
                onClick={() => ref.current?.showModal()}
                className="mt-5 inline-flex h-11 items-center gap-2 rounded-xl bg-[#C92A44] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#A8203A] focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#C92A44] focus-visible:ring-offset-2"
            >
                <Svg className="h-4 w-4">
                    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" />
                </Svg>
                Hapus Akun Saya Secara Permanen
            </button>

            {/* Konfirmasi sebelum menghapus */}
            <dialog
                ref={ref}
                aria-labelledby="hapus-judul"
                onClick={(e) => e.target === ref.current && ref.current.close()}
                className="m-auto w-[calc(100%-2rem)] max-w-[420px] rounded-3xl border border-edge bg-white p-7 text-navy shadow-[0_30px_70px_-24px_rgba(24,50,75,0.5)] backdrop:bg-navy/50"
            >
                <h2 id="hapus-judul" className="text-xl font-bold tracking-[-0.02em]">Hapus akun secara permanen?</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-body">
                    Seluruh data dan akses E-Surat Anda akan dihapus dari server desa dan tidak dapat dikembalikan.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-3">
                    <button
                        type="button"
                        onClick={() => ref.current?.close()}
                        className="inline-flex h-11 items-center justify-center rounded-xl border border-line bg-white text-sm font-semibold text-navy transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary"
                    >
                        Batal
                    </button>
                    <button
                        type="button"
                        disabled={proses}
                        onClick={() => router.delete('/profile', { onStart: () => setProses(true), onFinish: () => setProses(false) })}
                        className="inline-flex h-11 items-center justify-center rounded-xl bg-[#C92A44] text-sm font-semibold text-white transition-colors hover:bg-[#A8203A] focus:outline-none focus-visible:ring-[3px] focus-visible:ring-[#C92A44] focus-visible:ring-offset-2 disabled:opacity-60"
                    >
                        {proses ? 'Menghapus…' : 'Ya, hapus'}
                    </button>
                </div>
            </dialog>
        </section>
    );
}

export default function ProfileHome() {
    const { props } = usePage();
    const dariServer = props.auth?.user ?? {};
    const user = { ...CONTOH_PENGGUNA, ...dariServer, nama: dariServer.nama ?? dariServer.name ?? CONTOH_PENGGUNA.nama };
    const inisial = user.nama.trim().charAt(0).toUpperCase();

    return (
        <>
            <Head title="Profil - Praja Hub" />
            <DashboardNavbar halaman="profil" />

            <main className="min-h-[calc(100dvh-56px)] bg-canvas">
                <div className="mx-auto max-w-[1100px] space-y-5 px-5 py-8 sm:px-10">
                    {/* Kepala profil */}
                    <section className="flex flex-col gap-5 rounded-3xl border border-line bg-white p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex items-start gap-4">
                            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-cta text-2xl font-bold text-white" aria-hidden="true">{inisial}</span>
                            <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                    <h1 className="text-xl font-bold tracking-[-0.01em] text-navy">{user.nama}</h1>
                                    <Badge className="bg-[#ECFDF3] text-[#15803D]">
                                        <Svg className="h-3 w-3"><path d="M5 12.5l4.5 4.5L19 7.5" /></Svg>
                                        KTP sudah terverifikasi
                                    </Badge>
                                    <Badge className="bg-surface text-muted ring-1 ring-line">Warga {user.desa}</Badge>
                                </div>
                                <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-muted">
                                    <span className="font-mono font-semibold text-cta">NIK: {user.nik}</span>
                                    <span aria-hidden="true">•</span>
                                    <span>{user.alamat}</span>
                                    <span aria-hidden="true">•</span>
                                    <span>{user.nohp}</span>
                                </p>
                            </div>
                        </div>

                        <dl className="grid shrink-0 grid-cols-2 gap-3">
                            <div className="rounded-xl border border-line bg-surface px-4 py-2.5 text-center">
                                <dt className="text-[10px] font-bold uppercase tracking-[0.08em] text-muted">Status Berkas</dt>
                                <dd className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-[#15803D]">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" aria-hidden="true" />
                                    Layanan Aktif
                                </dd>
                            </div>
                            <div className="rounded-xl border border-line bg-surface px-4 py-2.5 text-center">
                                <dt className="text-[10px] font-bold uppercase tracking-[0.08em] text-muted">Verifikasi E-Surat</dt>
                                <dd className="mt-1 text-xs font-bold text-cta">Ber-QR Code</dd>
                            </div>
                        </dl>
                    </section>

                    <div className="grid items-start gap-5 lg:grid-cols-2">
                        <FormProfil user={user} />
                        <FormSandi />
                    </div>

                    <ZonaBahaya />
                </div>
            </main>
        </>
    );
}