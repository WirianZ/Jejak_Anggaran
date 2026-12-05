import { useEffect, useRef, useState } from 'react';

// Mengembalikan [ref, inView].
// Tempelkan `ref` ke sebuah elemen; `inView` menjadi true saat elemen itu pertama kali terlihat.
export default function useInView({ threshold = 0.3, rootMargin = '0px 0px -8% 0px' } = {}) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        if (!('IntersectionObserver' in window)) {
            setInView(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.disconnect(); // cukup sekali
                }
            },
            { threshold, rootMargin },
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [threshold, rootMargin]);

    return [ref, inView];
}