import { useEffect, useState } from 'react';
import { ambilInisial } from '../../features/dashboard-pegawai/shared/format';

// Foto profil bila ada; jika belum ada (atau gagal dimuat) tampil inisial nama.
// `className` mengatur ukuran, mis. "h-9 w-9 text-[13px]".
export default function Avatar({ nama, foto, className = 'h-9 w-9 text-[13px]' }) {
    const [gagal, setGagal] = useState(false);
    useEffect(() => setGagal(false), [foto]);

    if (foto && !gagal) {
        return <img src={foto} alt="" onError={() => setGagal(true)} className={`shrink-0 rounded-full bg-surface object-cover ${className}`} />;
    }

    return (
        <span className={`grid shrink-0 place-items-center rounded-full bg-cta font-bold text-white ${className}`} aria-hidden="true">
            {ambilInisial(nama)}
        </span>
    );
}
