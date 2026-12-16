import { useState, useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { LogoMark } from '../layout/brand';

// Halaman login dan daftar layar penuh: kiri form, kanan foto (foto disembunyikan di layar kecil).
// Foto ada di public/images/auth/.
export default function AuthLayout({ title, image, headline, children }) {

    const [leaving, setLeaving] = useState(false);

    useEffect(() => {
        router.prefetch('/', { method: 'get' }, { cacheFor: '5m' });
    }, []);

    const keBeranda = (e) => {
        // Biarkan perilaku normal untuk Ctrl/Cmd+klik (buka tab baru), dsb.
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

        e.preventDefault(); // tahan perpindahan halaman
        if (leaving) return; // cegah klik ganda

        const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (kurangiGerak) {
            router.visit('/');
            return;
        }

        setLeaving(true); // mulai animasi keluar
        setTimeout(() => router.visit('/'), 450); // pindah setelah animasi selesai
    };
    
    return (
        <>
            <Head title={`${title} - Praja Hub`} />

            <main className="min-h-dvh bg-white lg:grid lg:grid-cols-2">
                <section className={`${leaving ? 'auth-form-leave' : 'auth-form-enter'} flex min-h-dvh flex-col px-6 py-8 sm:px-12 lg:px-16 xl:px-24`}>
                    <div className="flex items-center justify-between gap-4">
                        <Link href="/" onClick={keBeranda} aria-label="Praja Hub, ke beranda" className="inline-flex items-center gap-2.5 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                            <LogoMark className="h-9 w-9 rounded-[10px]" iconClassName="h-5 w-5" />
                            <span className="text-[17px] font-bold tracking-tight text-navy">
                                Praja <span className="text-primary-dark">Hub</span>
                            </span>
                        </Link>

                        <Link
                            href="/"
                            onClick={keBeranda}
                            className="inline-flex items-center gap-1.5 rounded text-sm font-semibold text-body transition-colors hover:text-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M15 6l-6 6 6 6" />
                            </svg>
                            Beranda
                        </Link>
                    </div>

                    <div className="mx-auto flex w-full max-w-[460px] flex-1 flex-col justify-center py-10">{children}</div>
                </section>

                <aside className={`${leaving ? 'auth-photo-leave' : 'auth-photo-enter'} relative hidden overflow-hidden bg-slate-900 lg:sticky lg:top-0 lg:block lg:h-dvh`}>
                    <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-85" />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/35 to-slate-900/15" />
                    <div className="absolute inset-x-0 bottom-0 p-12 text-white xl:p-16">
                        <h2 className="max-w-[420px] text-balance text-[32px] font-bold leading-tight tracking-[-0.02em]">{headline}</h2>
                        <p className="mt-3 max-w-[420px] text-base leading-relaxed text-[#E1ECF7]">
                            Urus surat dan pantau anggaran desa dari satu tempat.
                        </p>
                    </div>
                </aside>
            </main>
        </>
    );
}