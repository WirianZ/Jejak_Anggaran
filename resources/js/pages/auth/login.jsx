import { useState } from 'react';
import { Link, router, useForm, usePage } from '@inertiajs/react';
import AuthLayout from '../../components/auth/authlayout';
import LupaAkunModal from '../../components/auth/lupaakunmodal';
import { PasswordField, TextField, digitsOnly, submitClass } from '../../components/ui/field';


const PESAN_DAFTAR_BERHASIL = 'Pendaftaran berhasil. Silakan masuk dengan NIK dan kata sandi Anda.';

// Pesan sukses muncul jika server mengirim flash `status` (atau `flash.status`),
// atau jika alamatnya /login?registered=1 (dipakai setelah daftar).
function usePesanSukses() {
    const { props } = usePage();
    const dariServer = props.flash?.status || props.flash?.success || props.status;
    if (dariServer) return typeof dariServer === 'string' ? dariServer : PESAN_DAFTAR_BERHASIL;
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('registered') === '1') {
        return PESAN_DAFTAR_BERHASIL;
    }
    return null;
}

export default function Login() {
    const [lupaOpen, setLupaOpen] = useState(false);
    const pesanSukses = usePesanSukses();
    const { data, setData, post, processing, errors, reset } = useForm({ nik: '', password: '' });
    const { loginCepat } = usePage().props;

    const submit = (e) => {
        e.preventDefault();
        post('/login', { onFinish: () => reset('password') });
    };

    return (
        <AuthLayout title="Masuk" image="/images/auth/login.jpg" headline="Transparansi dimulai dari desa.">
            <h1 className="text-[28px] font-bold tracking-[-0.02em] text-navy">Masuk</h1>
            <p className="mt-2 text-[15px] leading-relaxed text-body">Gunakan NIK dan kata sandi Anda.</p>

            {pesanSukses && (
                <div role="status" className="mt-5 flex items-start gap-3 rounded-xl border border-[#A6E5C0] bg-[#ECFDF3] px-4 py-3 text-[14px] leading-relaxed text-[#14532D]">
                    <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M8 12.5l3 3 5-6" />
                    </svg>
                    <span>{pesanSukses}</span>
                </div>
            )}

            {loginCepat && (
                <div className="mt-6 grid grid-cols-2 gap-3">
                    {[
                        { id: 2, judul: 'Pegawai', ket: 'Dashboard pegawai' },
                        { id: 1, judul: 'Warga', ket: 'Dashboard warga' },
                    ].map((akun) => (
                        <button
                            key={akun.id}
                            type="button"
                            onClick={() => router.post(`/login-cepat/${akun.id}`)}
                            className="rounded-2xl border border-line bg-white p-4 text-left transition-colors hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary"
                        >
                            <span className="block text-base font-bold text-navy">{akun.judul}</span>
                            <span className="mt-1 block text-xs text-muted">{akun.ket}</span>
                        </button>
                    ))}
                </div>
            )}


            <form onSubmit={submit} noValidate className="mt-6 space-y-5">
                <TextField
                    id="nik"
                    label="NIK"
                    icon="id"
                    inputMode="numeric"
                    autoComplete="username"
                    maxLength={16}
                    placeholder="16 digit NIK"
                    autoFocus
                    value={data.nik}
                    onChange={(e) => setData('nik', digitsOnly(e.target.value, 16))}
                    error={errors.nik}
                />

                <PasswordField
                    id="password"
                    label="Kata sandi"
                    autoComplete="current-password"
                    placeholder="Masukkan kata sandi"
                    value={data.password}
                    onChange={(e) => setData('password', e.target.value)}
                    error={errors.password}
                />

                <div className="flex justify-end">
                    <button
                        type="button"
                        onClick={() => setLupaOpen(true)}
                        className="rounded text-sm font-semibold text-cta transition-colors hover:text-cta-hover hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                        Lupa akun?
                    </button>
                </div>

                <button type="submit" disabled={processing} className={submitClass}>
                    {processing ? 'Memproses…' : 'Masuk'}
                </button>
            </form>

            <p className="mt-6 text-center text-[15px] text-body">
                Belum punya akun?{' '}
                <Link href="/register" className="rounded font-semibold text-cta transition-colors hover:text-cta-hover hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    Daftar
                </Link>
            </p>

            {/* Pop-up informasi "Lupa akun" di tengah kotak login */}
            <LupaAkunModal open={lupaOpen} onClose={() => setLupaOpen(false)} />
        </AuthLayout>
    );
}