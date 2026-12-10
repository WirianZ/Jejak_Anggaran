import { BriefcaseBusiness, User } from 'lucide-react';

// Warna peran konsisten di seluruh halaman Master User: warga = biru (warna utama), pegawai = ungu (sama dengan status "Menunggu TTD").
export const PERAN = {
    warga: {
        label: 'Warga',
        ikon: User,
        badge: 'bg-soft text-cta ring-[#BFDBFE]',
        cincin: 'ring-[#BFDBFE]',
        garis: 'border-[#BFDBFE]',
        pola: 'text-cta',
        aksen: 'bg-cta',
        avatar: '',
        tabAktif: 'border-cta bg-cta text-white',
    },
    pegawai: {
        label: 'Pegawai',
        ikon: BriefcaseBusiness,
        badge: 'bg-[#F1ECFE] text-[#5B33C4] ring-[#D9CCFA]',
        cincin: 'ring-[#D9CCFA]',
        garis: 'border-[#D9CCFA]',
        pola: 'text-[#5B33C4]',
        aksen: 'bg-[#5B33C4]',
        avatar: 'bg-[#5B33C4]!',
        tabAktif: 'border-[#5B33C4] bg-[#5B33C4] text-white',
    },
};

export function RoleBadge({ peran }) {
    const p = PERAN[peran] ?? PERAN.warga;
    const Ikon = p.ikon;
    return (
        <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${p.badge}`}>
            <Ikon className="h-3.5 w-3.5" aria-hidden="true" />
            {p.label}
        </span>
    );
}

export function StatusPill({ aktif }) {
    return (
        <span
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${
                aktif ? 'bg-[#ECFDF3] text-[#15803D] ring-[#BBF7D0]' : 'bg-[#FFF7E6] text-[#9A5B00] ring-[#FDE68A]'
            }`}
        >
            <span className={`h-1.5 w-1.5 rounded-full ${aktif ? 'bg-[#22C55E]' : 'bg-[#F59E0B]'}`} aria-hidden="true" />
            {aktif ? 'Aktif' : 'Nonaktif'}
        </span>
    );
}
