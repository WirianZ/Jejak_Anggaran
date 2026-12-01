import { Link, router, useForm } from '@inertiajs/react';
import AuthLayout from '../../components/auth/authlayout';
import { PasswordField, TextField, digitsOnly, submitClass } from '../../components/auth/field';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({ nik: '', nama: '', nohp: '', password: '' });

    const submit = (e) => {
        e.preventDefault();
        post('/register', {
            onSuccess: () => {
                // Setelah daftar, kembali ke halaman login dengan pesan "berhasil daftar".
                // Jika server sudah mengarahkan ke /login sendiri, langkah ini dilewati.
                if (window.location.pathname !== '/login') {
                    router.visit('/login?registered=1', { replace: true });
                }
            },
            onFinish: () => reset('password'),
        });
    };

    return (
        <AuthLayout title="Daftar Akun Warga" image="/images/auth/daftar.jpg" headline="Bergabung bersama warga desa.">
            <h1 className="text-[28px] font-bold tracking-[-0.02em] text-navy">Buat akun warga</h1>
            <p className="mt-2 text-[15px] leading-relaxed text-body">Gratis, cukup empat isian.</p>

            <form onSubmit={submit} noValidate className="mt-5 space-y-3.5">
                <TextField
                    id="nik"
                    label="NIK"
                    icon="id"
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={16}
                    placeholder="16 digit NIK sesuai KTP"
                    autoFocus
                    value={data.nik}
                    onChange={(e) => setData('nik', digitsOnly(e.target.value, 16))}
                    error={errors.nik}
                />

                <TextField
                    id="nama"
                    label="Nama lengkap"
                    icon="user"
                    autoComplete="name"
                    maxLength={100}
                    placeholder="Sesuai KTP"
                    value={data.nama}
                    onChange={(e) => setData('nama', e.target.value)}
                    error={errors.nama}
                />

                <TextField
                    id="nohp"
                    label="Nomor HP"
                    icon="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="081234567890"
                    hint="Gunakan nomor WhatsApp aktif."
                    value={data.nohp}
                    onChange={(e) => setData('nohp', e.target.value)}
                    error={errors.nohp}
                />

                <PasswordField
                    id="password"
                    label="Kata sandi"
                    autoComplete="new-password"
                    placeholder="Minimal 8 karakter"
                    value={data.password}
                    onChange={(e) => setData('password', e.target.value)}
                    error={errors.password}
                />

                <button type="submit" disabled={processing} className={`${submitClass} !mt-6`}>
                    {processing ? 'Memproses…' : 'Daftar'}
                </button>
            </form>

            <p className="mt-5 text-center text-[15px] text-body">
                Sudah punya akun?{' '}
                <Link href="/login" className="rounded font-semibold text-cta transition-colors hover:text-cta-hover hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    Masuk
                </Link>
            </p>
        </AuthLayout>
    );
}