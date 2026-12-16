import { useRef, useState } from 'react';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import {
    AlertTriangle,
    ArrowLeft,
    Camera,
    CheckCircle2,
    KeyRound,
    Lock,
    Mail,
    MapPin,
    Pencil,
    Phone,
    Save,
    ShieldCheck,
    Trash2,
} from 'lucide-react';
import DashboardNavbar from '../../components/layout/dashboardnavbar';
import EmployeeLayout from '../../components/layout/employeelayout';
import Avatar from '../../components/ui/avatar';
import { PasswordField, SelectField, TextField, digitsOnly } from '../../components/ui/field';

const JENIS_KELAMIN = ['Laki-laki', 'Perempuan'];
const AGAMA = ['Islam', 'Kristen', 'Katolik', 'Hindu', 'Buddha', 'Konghucu'];

const tombolBiru =
    'inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:h-10 sm:w-auto sm:text-[13px]';

const tombolSekunder =
    'inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 shadow-xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30 sm:h-10 sm:w-auto sm:text-[13px]';

const badgeKecil = (className) =>
    `inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${className}`;

function Kartu({ ikon, judul, deskripsi, aksiHeader, children, className = '' }) {
    return (
        <section className={`rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 ${className}`}>
            <header className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex min-w-0 items-start gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
                        {ikon}
                    </span>
                    <div className="min-w-0">
                        <h2 className="text-base font-bold tracking-tight text-slate-900">{judul}</h2>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{deskripsi}</p>
                    </div>
                </div>
                {aksiHeader && <div className="shrink-0 self-start">{aksiHeader}</div>}
            </header>
            <div className="mt-5">{children}</div>
        </section>
    );
}

function Tersimpan({ tampil, pesan = 'Perubahan disimpan.' }) {
    if (!tampil) return null;
    return (
        <span
            role="status"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700"
        >
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{pesan}</span>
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
            ikon={<ShieldCheck className="h-5 w-5" aria-hidden="true" />}
            judul="Informasi Profil & Kependudukan"
            deskripsi="Perbarui kontak aktif dan domisili Anda untuk sinkronisasi E-Surat resmi desa."
            aksiHeader={
                <span
                    className={badgeKecil(
                        edit
                            ? 'border-blue-200 bg-blue-50 text-blue-700'
                            : 'border-slate-200 bg-slate-50 text-slate-500'
                    )}
                >
                    {edit ? 'Mode Edit' : 'Mode Lihat'}
                </span>
            }
        >
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    put('/profile', { preserveScroll: true, onSuccess: () => { setDefaults(); setEdit(false); } });
                }}
                noValidate
                className="space-y-5"
            >
                <fieldset disabled={!edit} className="grid grid-cols-1 gap-4 disabled:opacity-85 sm:grid-cols-2">
                    <TextField
                        id="nik"
                        label="NIK"
                        icon="id"
                        readOnly
                        value={user.nik}
                        className="font-mono"
                        hint="Nomor Induk Kependudukan — terikat data desa dan tidak dapat diubah mandiri."
                        aside={
                            <span className={badgeKecil('border-slate-200 bg-slate-100 text-slate-500')}>
                                <Lock className="h-3 w-3" aria-hidden="true" />
                                Terkunci
                            </span>
                        }
                    />
                    <TextField
                        id="no_kk"
                        label="Nomor KK"
                        icon="id"
                        inputMode="numeric"
                        placeholder="16 digit nomor KK"
                        className="font-mono"
                        value={data.no_kk}
                        onChange={(e) => setData('no_kk', digitsOnly(e.target.value, 16))}
                        error={errors.no_kk}
                        hint="Nomor Kartu Keluarga sesuai KK Anda (16 digit angka)."
                        aside={<span className="text-[11px] font-medium text-slate-400">Bisa diisi</span>}
                    />

                    <div className="sm:col-span-2">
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
                    </div>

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
                        className="font-mono"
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
                        aside={<span className="text-[11px] font-medium text-slate-400">Opsional</span>}
                    />

                    <div className="sm:col-span-2">
                        <TextField
                            id="alamat"
                            label="Alamat Domisili (RT/RW / Dusun)"
                            icon="pin"
                            autoComplete="street-address"
                            value={data.alamat}
                            onChange={(e) => setData('alamat', e.target.value)}
                            error={errors.alamat}
                        />
                    </div>
                </fieldset>

                <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:flex-wrap sm:items-center">
                    {edit ? (
                        <>
                            <button key="simpan" type="submit" disabled={processing} className={tombolBiru}>
                                <Save className="h-4 w-4" aria-hidden="true" />
                                {processing ? 'Menyimpan…' : 'Simpan perubahan'}
                            </button>
                            <button
                                type="button"
                                onClick={() => { reset(); clearErrors(); setEdit(false); }}
                                className={tombolSekunder}
                            >
                                Batal
                            </button>
                        </>
                    ) : (
                        <button
                            key="edit"
                            type="button"
                            onClick={(e) => { e.preventDefault(); setEdit(true); }}
                            className={tombolBiru}
                        >
                            <Pencil className="h-4 w-4" aria-hidden="true" />
                            Edit profil
                        </button>
                    )}
                    <Tersimpan tampil={recentlySuccessful} pesan="Data profil berhasil disimpan." />
                </div>
            </form>
        </Kartu>
    );
}

function FormSandi({ stickyClass = 'lg:sticky lg:top-24' }) {
    const { data, setData, put, processing, errors, reset, recentlySuccessful } = useForm({
        password_lama: '',
        password: '',
        password_confirmation: '',
    });

    const sandiCocok =
        Boolean(data.password) &&
        Boolean(data.password_confirmation) &&
        data.password === data.password_confirmation;

    return (
        <Kartu
            ikon={<KeyRound className="h-5 w-5" aria-hidden="true" />}
            judul="Perbarui Kata Sandi Akun"
            deskripsi="Gunakan kombinasi kata sandi yang kuat untuk menjaga keamanan akun dan berkas Anda."
            className={stickyClass}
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
                    aside={<span className="text-[11px] font-medium text-slate-400">Min. 8 karakter</span>}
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
                    aside={
                        data.password_confirmation ? (
                            <span className={`text-[11px] font-semibold ${sandiCocok ? 'text-emerald-600' : 'text-rose-600'}`}>
                                {sandiCocok ? 'Cocok' : 'Belum cocok'}
                            </span>
                        ) : null
                    }
                    value={data.password_confirmation}
                    onChange={(e) => setData('password_confirmation', e.target.value)}
                    error={errors.password_confirmation}
                />

                <div className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 text-xs leading-relaxed text-slate-500">
                    <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                    <span>Jangan bagikan kata sandi akun kepada siapa pun untuk melindungi data kependudukan Anda.</span>
                </div>

                <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:flex-wrap sm:items-center">
                    <button type="submit" disabled={processing} className={tombolBiru}>
                        <Save className="h-4 w-4" aria-hidden="true" />
                        {processing ? 'Memproses…' : 'Perbarui Kata Sandi'}
                    </button>
                    <Tersimpan tampil={recentlySuccessful} pesan="Kata sandi berhasil diperbarui." />
                </div>
            </form>
        </Kartu>
    );
}

function ZonaBahaya() {
    const { props } = usePage();
    const ref = useRef(null);
    const [proses, setProses] = useState(false);

    return (
        <section className="rounded-2xl border border-rose-200 bg-rose-50/50 p-4 shadow-sm sm:p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-6">
                <div className="flex min-w-0 items-start gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-rose-200/80 bg-rose-100 text-rose-600">
                        <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                        <h2 className="text-base font-bold tracking-tight text-rose-900">
                            Zona Bahaya: Penonaktifan & Penghapusan Akun
                        </h2>
                        <p className="mt-0.5 text-xs leading-relaxed text-rose-700/85">
                            Setelah akun dihapus, seluruh data identitas dan akses menuju E-Surat Anda akan dihapus secara permanen dari server desa. Tindakan ini tidak dapat dibatalkan.
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={() => ref.current?.showModal()}
                    className="inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-rose-700 active:bg-rose-800 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-rose-500/40 focus-visible:ring-offset-2 sm:h-10 sm:w-auto sm:text-[13px]"
                >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    Hapus Akun Secara Permanen
                </button>
            </div>

            {props.errors?.hapus_akun && (
                <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-white px-4 py-3 text-xs font-medium text-rose-700 sm:text-[13px]">
                    {props.errors.hapus_akun}
                </p>
            )}

            {/* Konfirmasi sebelum menghapus */}
            <dialog
                ref={ref}
                aria-labelledby="hapus-judul"
                onClick={(e) => e.target === ref.current && ref.current.close()}
                className="m-auto w-[calc(100%-2rem)] max-w-[440px] rounded-2xl border border-slate-200 bg-white p-5 text-slate-800 shadow-2xl backdrop:bg-slate-900/45 backdrop:backdrop-blur-[2px] sm:p-6"
            >
                <div className="flex items-start gap-3 border-b border-slate-100 pb-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-rose-100 text-rose-600">
                        <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                        <h2 id="hapus-judul" className="text-base font-bold tracking-tight text-slate-900">
                            Hapus akun secara permanen?
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Tindakan permanen dan tidak dapat dipulihkan.
                        </p>
                    </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    Seluruh data dan akses E-Surat Anda akan dihapus dari server desa dan tidak dapat dikembalikan.
                </p>
                <div className="mt-6 flex flex-col-reverse gap-2.5 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
                    <button
                        type="button"
                        onClick={() => ref.current?.close()}
                        className={tombolSekunder}
                    >
                        Batal
                    </button>
                    <button
                        type="button"
                        disabled={proses}
                        onClick={() => router.delete('/profile', {
                            onStart: () => setProses(true),
                            onError: () => ref.current?.close(),
                            onFinish: () => setProses(false),
                        })}
                        className="inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-rose-700 active:bg-rose-800 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-rose-500/40 focus-visible:ring-offset-2 disabled:opacity-60 sm:h-10 sm:w-auto sm:text-[13px]"
                    >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                        {proses ? 'Menghapus…' : 'Ya, hapus'}
                    </button>
                </div>
            </dialog>
        </section>
    );
}

export default function ProfileHome() {
    const { props } = usePage();
    const user = props.profil;
    const pegawai = props.auth.user.id_role === 2;
    const input = useRef(null);

    const gantiFoto = (e) => {
        const foto = e.target.files?.[0];
        e.target.value = '';
        if (foto) router.post('/profile/foto', { foto }, { forceFormData: true, preserveScroll: true });
    };

    const isi = (
        <div className="space-y-5 sm:space-y-6">
            {/* Header Halaman */}
            <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                        <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                            Pengaturan Profil & Data Diri
                        </h1>
                        <span
                            className={badgeKecil(
                                pegawai
                                    ? 'border-blue-200 bg-blue-50 text-blue-700'
                                    : 'border-emerald-200 bg-emerald-50 text-emerald-700'
                            )}
                        >
                            {pegawai ? 'Aparatur Desa' : 'Warga Mandiri'}
                        </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 sm:text-[13px]">
                        Kelola data identitas kependudukan, kontak aktif pelayanan surat, dan keamanan akun PrajaHub.
                    </p>
                </div>

                <Link
                    href={pegawai ? '/dashboard/pegawai' : '/dashboard/warga'}
                    className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30 sm:h-9 sm:w-auto sm:px-3.5"
                >
                    <ArrowLeft className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>Kembali ke Dashboard</span>
                </Link>
            </header>

            {/* Kartu Hero Identitas */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center min-w-0">
                        <button
                            type="button"
                            onClick={() => input.current?.click()}
                            className="group relative mb-1.5 shrink-0 self-start rounded-full focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/40 sm:mb-0"
                            aria-label="Ganti foto profil"
                            title="Ganti foto profil"
                        >
                            <Avatar
                                nama={user.nama}
                                foto={user.foto}
                                className="h-16 w-16 text-xl ring-2 ring-slate-100 sm:h-20 sm:w-20 sm:text-2xl"
                            />
                            <span className="absolute -bottom-2 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[10px] font-bold text-blue-600 shadow-xs transition-colors group-hover:border-blue-200 group-hover:bg-blue-50">
                                <Camera className="h-2.5 w-2.5" aria-hidden="true" />
                                Ubah
                            </span>
                        </button>
                        <input
                            ref={input}
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={gantiFoto}
                            className="sr-only"
                            tabIndex={-1}
                            aria-hidden="true"
                        />

                        <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                                <h2 className="break-words text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                                    {user.nama}
                                </h2>
                                <span className={badgeKecil('border-emerald-200 bg-emerald-50 text-emerald-700')}>
                                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                                    Terverifikasi
                                </span>
                                <span
                                    className={badgeKecil(
                                        pegawai
                                            ? 'border-blue-200 bg-blue-50 text-blue-700'
                                            : 'border-slate-200 bg-slate-100 text-slate-700'
                                    )}
                                >
                                    {pegawai ? (user.jabatan ?? 'Pegawai Desa') : 'Warga'}
                                </span>
                            </div>

                            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-slate-500">
                                <span className="font-mono font-semibold text-blue-700">
                                    NIK: {user.nik || 'belum diisi'}
                                </span>
                                {user.alamat && (
                                    <span className="inline-flex min-w-0 max-w-full items-center gap-1">
                                        <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                                        <span className="truncate">{user.alamat}</span>
                                    </span>
                                )}
                                {user.nohp && (
                                    <span className="inline-flex items-center gap-1">
                                        <Phone className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                                        <span className="font-mono">{user.nohp}</span>
                                    </span>
                                )}
                                {user.email && (
                                    <span className="inline-flex min-w-0 max-w-full items-center gap-1">
                                        <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                                        <span className="break-all sm:truncate">{user.email}</span>
                                    </span>
                                )}
                            </div>

                            {props.errors.foto && (
                                <p role="alert" className="mt-2.5 inline-block rounded-lg border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
                                    {props.errors.foto}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="grid shrink-0 grid-cols-2 gap-2.5 border-t border-slate-100 pt-4 sm:flex sm:gap-3 md:border-t-0 md:pt-0">
                        <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 text-center sm:min-w-[132px]">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Status Akun</div>
                            <div className="mt-0.5 flex items-center justify-center gap-1 text-xs font-bold text-emerald-600">
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>Layanan Aktif</span>
                            </div>
                        </div>
                        <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 text-center sm:min-w-[132px]">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">E-Surat</div>
                            <div className="mt-0.5 text-xs font-bold text-blue-700">
                                Terhubung NIK
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Grid Formulir: Informasi Profil & Keamanan Sandi */}
            <div className={`grid grid-cols-1 gap-5 sm:gap-6 ${pegawai ? 'xl:grid-cols-12 xl:items-start' : 'lg:grid-cols-12 lg:items-start'}`}>
                <div className={pegawai ? 'xl:col-span-7' : 'lg:col-span-7'}>
                    <FormProfil user={user} />
                </div>
                <div className={pegawai ? 'xl:col-span-5' : 'lg:col-span-5'}>
                    <FormSandi stickyClass={pegawai ? 'xl:sticky xl:top-24' : 'lg:sticky lg:top-24'} />
                </div>
            </div>

            {/* Zona Bahaya */}
            <ZonaBahaya />
        </div>
    );

    return (
        <>
            <Head title="Pengaturan Profil & Data Diri - PrajaHub" />
            {pegawai ? (
                <EmployeeLayout aktif="" judul="Profil Saya">
                    {isi}
                </EmployeeLayout>
            ) : (
                <>
                    <DashboardNavbar halaman="profil" />
                    <main className="min-h-[calc(100dvh-64px)] bg-slate-100/80 text-slate-800">
                        <div className="mx-auto max-w-6xl px-3.5 py-5 sm:px-6 sm:py-8 lg:px-8">
                            {isi}
                        </div>
                    </main>
                </>
            )}
        </>
    );
}
