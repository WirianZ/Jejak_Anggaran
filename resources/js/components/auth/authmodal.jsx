import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { router, useForm } from '@inertiajs/react';
import LupaAkunModal from './lupaakunmodal';
import { PasswordField, TextField, digitsOnly, submitClass } from './field';

// Gambar sisi kanan (file ada di public/images/auth/).
const AUTH_IMAGES = {
    login: '/images/auth/login.jpg',
    register: '/images/auth/daftar.jpg',
};

const linkButton =
    'rounded font-semibold text-cta transition-colors hover:text-cta-hover hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary';

/* ---------------------------------------------------------------------------
 * Konteks: tombol Login / Sign Up di navbar memanggil `useAuthModal().open('login' | 'register')`.
 * ------------------------------------------------------------------------- */
const AuthModalContext = createContext({ mode: null, open: () => {}, close: () => {} });

export const useAuthModal = () => useContext(AuthModalContext);

export function AuthModalProvider({ children, initialMode = null }) {
    const [mode, setMode] = useState(initialMode);
    const modeRef = useRef(initialMode);

    const open = useCallback((next) => {
        modeRef.current = next;
        setMode(next);
    }, []);

    const close = useCallback(() => {
        if (!modeRef.current) return;
        modeRef.current = null;
        setMode(null);
        // Dibuka lewat alamat /login atau /register (misalnya dari redirect): kembalikan alamat ke beranda.
        if (['/login', '/register'].includes(window.location.pathname)) {
            router.visit('/', { replace: true, preserveScroll: true });
        }
    }, []);

    // Server meminta pop-up terbuka (GET /login atau /register mengirim prop `authModal`).
    useEffect(
        () =>
            router.on('navigate', (event) => {
                const next = event.detail.page.props.authModal;
                if (next) open(next);
            }),
        [open],
    );

    const value = useMemo(() => ({ mode, open, close }), [mode, open, close]);

    return (
        <AuthModalContext.Provider value={value}>
            {children}
            <AuthModal />
        </AuthModalContext.Provider>
    );
}

/* ---------------------------------------------------------------------------
 * Form
 * ------------------------------------------------------------------------- */
function LoginForm({ onSuccess, onSwitch }) {
    const [lupaOpen, setLupaOpen] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({ nik: '', password: '' });

    const submit = (e) => {
        e.preventDefault();
        post('/login', { preserveScroll: true, onSuccess, onFinish: () => reset('password') });
    };

    return (
        <>
            <h2 id="auth-judul" className="text-[28px] font-bold tracking-[-0.02em] text-navy">Masuk</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-body">
                Gunakan NIK dan kata sandi Anda.
            </p>

            <form onSubmit={submit} noValidate className="mt-6 space-y-5">
                <TextField
                    id="nik"
                    label="NIK"
                    inputMode="numeric"
                    autoComplete="username"
                    maxLength={16}
                    icon="id"
                    placeholder="16 digit NIK"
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
                    <button type="button" onClick={() => setLupaOpen(true)} className={`${linkButton} text-sm`}>
                        Lupa akun?
                    </button>
                </div>

                <button type="submit" disabled={processing} className={submitClass}>
                    {processing ? 'Memproses…' : 'Masuk'}
                </button>
            </form>

            <p className="mt-6 text-center text-[15px] text-body">
                Belum punya akun?{' '}
                <button type="button" onClick={onSwitch} className={linkButton}>Daftar</button>
            </p>

            {/* Kotak kecil "Lupa akun" di tengah kotak login */}
            <LupaAkunModal open={lupaOpen} onClose={() => setLupaOpen(false)} />
        </>
    );
}

function RegisterForm({ onSuccess, onSwitch }) {
    const { data, setData, post, processing, errors, reset } = useForm({ nik: '', nama: '', nohp: '', password: '' });

    const submit = (e) => {
        e.preventDefault();
        post('/register', { preserveScroll: true, onSuccess, onFinish: () => reset('password') });
    };

    return (
        <>
            <h2 id="auth-judul" className="text-[28px] font-bold tracking-[-0.02em] text-navy">Buat akun warga</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-body">
                Gratis, cukup empat isian.
            </p>

            <form onSubmit={submit} noValidate className="mt-4 space-y-3.5">
                <TextField
                    id="nik"
                    label="NIK"
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={16}
                    icon="id"
                    placeholder="16 digit NIK sesuai KTP"
                    value={data.nik}
                    onChange={(e) => setData('nik', digitsOnly(e.target.value, 16))}
                    error={errors.nik}
                />

                <TextField
                    id="nama"
                    label="Nama lengkap"
                    autoComplete="name"
                    maxLength={100}
                    icon="user"
                    placeholder="Sesuai KTP"
                    value={data.nama}
                    onChange={(e) => setData('nama', e.target.value)}
                    error={errors.nama}
                />

                <TextField
                    id="nohp"
                    label="Nomor HP"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    icon="phone"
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
                <button type="button" onClick={onSwitch} className={linkButton}>Masuk</button>
            </p>

        </>
    );
}

/* ---------------------------------------------------------------------------
 * Kotak pop-up: form di kiri, gambar di kanan (gambar disembunyikan di layar kecil).
 * Memakai <dialog> bawaan browser: fokus terkunci di dalam kotak, Esc menutup,
 * dan klik di luar kotak juga menutup.
 * ------------------------------------------------------------------------- */
function AuthModal() {
    const { mode, open, close } = useAuthModal();
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (mode && !dialog.open) {
            dialog.showModal();
            document.body.style.overflow = 'hidden';
        }
        if (mode) dialog.querySelector('input')?.focus();
        if (!mode && dialog.open) dialog.close();
        if (!mode) document.body.style.overflow = '';
    }, [mode]);

    useEffect(() => () => { document.body.style.overflow = ''; }, []);

    return (
        <dialog
            ref={dialogRef}
            onClose={(e) => e.target === e.currentTarget && close()}
            onClick={(e) => e.target === dialogRef.current && dialogRef.current.close()}
            aria-labelledby="auth-judul"
            className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[1000px] overflow-y-auto overflow-x-hidden rounded-[28px] border border-edge bg-white p-0 text-navy shadow-[0_40px_90px_-30px_rgba(10,25,41,0.6)] backdrop:bg-navy/60 backdrop:backdrop-blur-[3px]"
        >
            {/* Satu kotak dibagi dua: kiri form, kanan foto (foto disembunyikan di layar kecil). */}
            <div className="relative grid lg:min-h-[660px] lg:grid-cols-2">
                <button
                    type="button"
                    onClick={() => dialogRef.current?.close()}
                    aria-label="Tutup"
                    className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-xl bg-white/90 text-navy shadow-sm ring-1 ring-edge transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                        <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                </button>

                <section className="flex flex-col p-7 sm:p-10 lg:p-12">
                    <div className="flex items-center gap-2.5">
                        <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-cta text-sm font-bold text-white">P</span>
                        <span className="text-[17px] font-bold tracking-tight text-navy">Praja <span className="text-primary-dark">Hub</span></span>
                    </div>

                    <div className="mt-8 flex flex-1 flex-col justify-center">
                        {mode === 'login' && <LoginForm onSuccess={close} onSwitch={() => open('register')} />}
                        {mode === 'register' && <RegisterForm onSuccess={close} onSwitch={() => open('login')} />}
                    </div>
                </section>

                <aside className="relative hidden overflow-hidden bg-navy lg:block">
                    {mode && (
                        <img
                            key={mode}
                            src={AUTH_IMAGES[mode]}
                            alt=""
                            className="absolute inset-0 h-full w-full object-cover"
                        />
                    )}
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-10 text-white">
                        <h2 className="max-w-[340px] text-balance text-[26px] font-bold leading-tight tracking-[-0.02em]">
                            {mode === 'register' ? 'Bergabung bersama warga desa.' : 'Transparansi dimulai dari desa.'}
                        </h2>
                        <p className="mt-2 max-w-[340px] text-[15px] leading-relaxed text-[#E1ECF7]">
                            Urus surat dan pantau anggaran desa dari satu tempat.
                        </p>
                    </div>
                </aside>
            </div>
        </dialog>
    );
}