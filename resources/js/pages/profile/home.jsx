import { useRef, useState } from 'react';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import DashboardNavbar from '../../components/layout/dashboardnavbar';
import EmployeeLayout from '../../components/layout/employeelayout';
import Avatar from '../../components/ui/avatar';
import { PasswordField, SelectField, TextField, digitsOnly } from '../../components/ui/field';

const JENIS_KELAMIN = ['Laki-laki', 'Perempuan'];
const AGAMA = ['Islam', 'Kristen', 'Katolik', 'Hindu', 'Buddha', 'Konghucu'];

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
        <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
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
    const [edit, setEdit] = useState(false);
    const { data, setData, put, processing, errors, recentlySuccessful, reset, clearErrors, setDefaults } = useForm({
        nama: user.nama,
        nohp: user.nohp ?? '',
        email: user.email ?? '',
        alamat: user.alamat ?? '',
        no_kk: user.no_kk ?? '',
        jenis_kelamin: user.jenis_kelamin ?? '',
        agama: user.agama ?? '',
        tempat_lahir: user.tempat_lahir ?? '',
        tanggal_lahir: user.tanggal_lahir ?? '',
    });

    return (
        <Kartu
            ikon={<Svg><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></Svg>}
            judul="Informasi Profil & Kependudukan"
            deskripsi={`Perbarui kontak aktif dan domisili Anda untuk sinkronisasi E-Surat resmi desa.`}
        >
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    put('/profile', { preserveScroll: true, onSuccess: () => { setDefaults(); setEdit(false); } });
                }}
                noValidate
                className="space-y-4"
            >
                <fieldset disabled={!edit} className="grid gap-x-5 gap-y-4 disabled:opacity-80 sm:grid-cols-2">
                    <TextField
                        id="nik"
                        label="Nomor Induk Kependudukan (NIK)"
                        icon="id"
                        readOnly
                        value={user.nik}
                        className="font-mono"
                        hint="Terikat dengan data kependudukan desa dan tidak dapat diubah mandiri."
                        aside={<Badge className="bg-surface text-muted ring-1 ring-line">Terkunci Permanen</Badge>}
                    />
                    <TextField
                        id="no_kk"
                        label="Nomor Kartu Keluarga (KK)"
                        icon="id"
                        inputMode="numeric"
                        placeholder="16 digit nomor KK"
                        className="font-mono"
                        value={data.no_kk}
                        onChange={(e) => setData('no_kk', digitsOnly(e.target.value, 16))}
                        error={errors.no_kk}
                        hint="Isi sesuai Kartu Keluarga Anda (16 digit angka)."
                        aside={<span className="text-xs text-muted">Bisa diisi</span>}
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
                    <SelectField
                        id="jenis_kelamin"
                        label="Jenis Kelamin"
                        icon="gender"
                        options={JENIS_KELAMIN}
                        placeholder="Pilih jenis kelamin"
                        autoComplete="sex"
                        value={data.jenis_kelamin}
                        onChange={(e) => setData('jenis_kelamin', e.target.value)}
                        error={errors.jenis_kelamin}
                    />

                    <SelectField
                        id="agama"
                        label="Agama"
                        icon="pray"
                        options={AGAMA}
                        placeholder="Pilih agama"
                        value={data.agama}
                        onChange={(e) => setData('agama', e.target.value)}
                        error={errors.agama}
                    />
                    <TextField
                        id="tempat_lahir"
                        label="Tempat Lahir"
                        icon="pin"
                        maxLength={60}
                        placeholder="Contoh: Banyumas"
                        value={data.tempat_lahir}
                        onChange={(e) => setData('tempat_lahir', e.target.value)}
                        error={errors.tempat_lahir}
                    />

                    <TextField
                        id="tanggal_lahir"
                        label="Tanggal Lahir"
                        icon="calendar"
                        type="date"
                        autoComplete="bday"
                        max={new Date().toISOString().slice(0, 10)}
                        value={data.tanggal_lahir}
                        onChange={(e) => setData('tanggal_lahir', e.target.value)}
                        error={errors.tanggal_lahir}
                    />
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
                    <TextField
                        id="alamat"
                        label="Alamat Domisili (RT/RW / Dusun)"
                        icon="pin"
                        autoComplete="street-address"
                        value={data.alamat}
                        onChange={(e) => setData('alamat', e.target.value)}
                        error={errors.alamat}
                    />
                </fieldset>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                    {edit ? (
                        <>
                            <button key="simpan" type="submit" disabled={processing} className={tombolBiru}>
                                <Simpan />
                                {processing ? 'Menyimpan…' : 'Simpan perubahan'}
                            </button>
                            <button type="button" onClick={() => { reset(); clearErrors(); setEdit(false); }} className="h-11 rounded-xl border border-line px-5 text-sm font-semibold text-navy hover:bg-surface">
                                Batal
                            </button>
                        </>
                    ) : (
                        <button key="edit" type="button" onClick={(e) => { e.preventDefault(); setEdit(true); }} className={tombolBiru}>
                            Edit profil
                        </button>
                    )}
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
        <section className="rounded-2xl border border-[#F3CBD1] bg-[#FDF3F4] p-6 shadow-sm sm:p-8">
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

const TAB = [
    {
        id: 'pribadi',
        label: 'Informasi Pribadi',
        ikon: <Svg className="h-4 w-4"><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></Svg>,
    },
    {
        id: 'keamanan',
        label: 'Keamanan & Sandi',
        ikon: <Svg className="h-4 w-4"><rect x="5" y="11" width="14" height="9" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></Svg>,
    },
    {
        id: 'akun',
        label: 'Preferensi & Hapus Akun',
        ikon: <Svg className="h-4 w-4"><path d="M12 4l9 16H3z" /><path d="M12 10v4M12 17.2v.1" /></Svg>,
    },
];

function TabBar({ aktif, setAktif }) {
    const refs = useRef([]);

    // Panah kiri/kanan, Home, End memindahkan tab (pola WAI-ARIA).
    const onKeyDown = (e, i) => {
        const peta = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: TAB.length - 1 };
        if (!(e.key in peta)) return;
        e.preventDefault();
        const n = (peta[e.key] + TAB.length) % TAB.length;
        setAktif(TAB[n].id);
        refs.current[n]?.focus();
    };

    return (
        <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div role="tablist" aria-label="Pengaturan profil" className="mx-auto flex w-max min-w-full justify-start gap-1 border-b border-[#E2E8F0] sm:justify-center">
                {TAB.map((t, i) => {
                    const on = aktif === t.id;
                    return (
                        <button
                            key={t.id}
                            ref={(el) => (refs.current[i] = el)}
                            type="button"
                            role="tab"
                            id={`tab-${t.id}`}
                            aria-selected={on}
                            aria-controls={`panel-${t.id}`}
                            tabIndex={on ? 0 : -1}
                            onClick={() => setAktif(t.id)}
                            onKeyDown={(e) => onKeyDown(e, i)}
                            className={`-mb-px inline-flex shrink-0 items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${
                                on ? 'border-cta text-cta' : 'border-transparent text-muted hover:text-navy'
                            }`}
                        >
                            {t.ikon}
                            {t.label}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

export default function ProfileHome() {
    const { props } = usePage();
    const user = props.profil;
    const pegawai = props.auth.user.id_role === 2;
    const [aktif, setAktif] = useState('pribadi');
    const input = useRef(null);

    const gantiFoto = (e) => {
        const foto = e.target.files?.[0];
        e.target.value = '';
        if (foto) router.post('/profile/foto', { foto }, { forceFormData: true, preserveScroll: true });
    };

    const isi = (
        <div className="mx-auto max-w-5xl space-y-5 px-4 py-8 sm:px-6">
            {/* Pegawai: kartu gradasi biru seperti dashboardnya. Warga: kartu putih seperti dashboardnya. */}
            <section className={`flex flex-wrap items-center gap-5 rounded-3xl p-6 sm:p-7 ${pegawai ? 'bg-gradient-to-br from-[#14304F] via-[#1D4ED8] to-[#0EA5E9] text-white shadow-lg shadow-blue-900/15' : 'border border-line bg-white text-navy shadow-sm'}`}>
                <button type="button" onClick={() => input.current.click()} className="group relative shrink-0 rounded-full focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary" aria-label="Ganti foto profil">
                    <Avatar nama={user.nama} foto={user.foto} className="h-24 w-24 text-3xl ring-4 ring-white/40" />
                    <span className="absolute -bottom-1 -right-1 rounded-full bg-white px-2 py-1 text-[11px] font-bold text-cta shadow">Ubah</span>
                </button>
                <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" onChange={gantiFoto} className="sr-only" tabIndex={-1} aria-hidden="true" />
                <div className="min-w-0 flex-1">
                    <h1 className="truncate text-2xl font-extrabold tracking-[-0.02em]">{user.nama}</h1>
                    <p className="mt-1 text-sm opacity-80">{pegawai ? (user.jabatan ?? 'Pegawai Desa') : 'Warga'}</p>
                    <p className="mt-1 font-mono text-sm opacity-80">NIK {user.nik || 'belum diisi'}</p>
                    {props.errors.foto && <p role="alert" className="mt-2 inline-block rounded-lg bg-[#FEE2E2] px-2.5 py-1 text-xs font-semibold text-[#991B1B]">{props.errors.foto}</p>}
                </div>
            </section>

            <TabBar aktif={aktif} setAktif={setAktif} />

            <div role="tabpanel" id={`panel-${aktif}`} aria-labelledby={`tab-${aktif}`} tabIndex={0} className="focus:outline-none">
                {aktif === 'pribadi' && <FormProfil user={user} />}
                {aktif === 'keamanan' && <FormSandi />}
                {aktif === 'akun' && <ZonaBahaya />}
            </div>
        </div>
    );

    return (
        <>
            <Head title="Profil - Praja Hub" />
            {pegawai ? (
                <EmployeeLayout aktif="" judul="Profil Saya">{isi}</EmployeeLayout>
            ) : (
                <>
                    <DashboardNavbar halaman="profil" />
                    <main className="min-h-[calc(100dvh-56px)] bg-surface">{isi}</main>
                </>
            )}
        </>
    );
}
