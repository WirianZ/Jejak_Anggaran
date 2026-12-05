import { useEffect, useMemo, useState } from 'react';
import useInView from '../../hooks/useinview';

const kurangiGerak = () =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Angka yang naik dari `from` ke `to` saat pertama terlihat.
// Pakai prefix/suffix/decimals untuk format sederhana, atau `format` (fungsi) untuk format khusus, mis. formatRupiah.
export default function CountUp({ to, from = 0, duration = 1400, decimals = 0, prefix = '', suffix = '', format }) {
    const [ref, inView] = useInView();
    const [value, setValue] = useState(() => (kurangiGerak() ? to : from));

    const angka = useMemo(
        () => new Intl.NumberFormat('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }),
        [decimals],
    );
    const tampil = (n) => (format ? format(n) : `${prefix}${angka.format(n)}${suffix}`);

    useEffect(() => {
        if (!inView || kurangiGerak()) return;

        let raf;
        let mulai;
        const tick = (now) => {
            if (mulai === undefined) mulai = now;
            const t = Math.min((now - mulai) / duration, 1); // progres 0 → 1
            const halus = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
            setValue(from + (to - from) * halus);
            if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);

        return () => cancelAnimationFrame(raf);
    }, [inView, to, from, duration]);

    return (
        <span ref={ref} className="relative inline-block">
            {/* Teks akhir: menjaga lebar tetap (tidak goyang) dan tetap terbaca pembaca layar */}
            <span className="opacity-0">{tampil(to)}</span>
            {/* Teks yang beranimasi, ditumpuk di atasnya */}
            <span aria-hidden="true" className="absolute inset-0">
                {tampil(value)}
            </span>
        </span>
    );
}