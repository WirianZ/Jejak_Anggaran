import { useEffect, useRef, useState } from 'react';

// Membungkus elemen agar muncul pelan saat masuk layar.
// delay = jeda dalam milidetik (untuk efek bergantian antar kartu).
export default function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
    const ref = useRef(null);
    const [shown, setShown] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        // Browser lama atau pengguna "kurangi gerakan": langsung tampilkan.
        const tanpaGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (tanpaGerak || !('IntersectionObserver' in window)) {
            setShown(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShown(true);
                    observer.disconnect(); // cukup sekali, berhenti mengawasi
                }
            },
            { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <Tag
            ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`reveal ${shown ? 'reveal-in' : ''} ${className}`}
        >
            {children}
        </Tag>
    );
}