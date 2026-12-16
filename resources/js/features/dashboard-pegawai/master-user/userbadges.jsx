import { BriefcaseBusiness, User } from 'lucide-react';

// Warna peran konsisten di seluruh halaman Master User: warga = biru, pegawai = violet lembut.
export const PERAN = {
    warga: {
        label: 'Warga',
        ikon: User,
        badge: 'border-blue-200/80 bg-blue-50 text-blue-700',
        cincin: 'ring-blue-200',
        garis: 'border-blue-200/80',
        pola: 'text-blue-600',
        aksen: 'bg-blue-600',
        avatar: '',
        tabAktif: 'border-blue-600 bg-blue-600 text-white shadow-xs shadow-blue-600/20',
    },
    pegawai: {
        label: 'Pegawai',
        ikon: BriefcaseBusiness,
        badge: 'border-violet-200/80 bg-violet-50 text-violet-700',
        cincin: 'ring-violet-200',
        garis: 'border-violet-200/80',
        pola: 'text-violet-600',
        aksen: 'bg-violet-600',
        avatar: 'bg-violet-600!',
        tabAktif: 'border-violet-600 bg-violet-600 text-white shadow-xs shadow-violet-600/20',
    },
};

export function RoleBadge({ peran }) {
    const p = PERAN[peran] ?? PERAN.warga;
    const Ikon = p.ikon;
    return (
        <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${p.badge}`}>
            <Ikon className="h-3 w-3 shrink-0" aria-hidden="true" />
            {p.label}
        </span>
    );
}

export function StatusPill({ aktif }) {
    return (
        <span
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${
                aktif
                    ? 'border-emerald-200/80 bg-emerald-50 text-emerald-700'
                    : 'border-amber-200/80 bg-amber-50 text-amber-700'
            }`}
        >
            <span className={`h-1.5 w-1.5 rounded-full ${aktif ? 'bg-emerald-500' : 'bg-amber-500'}`} aria-hidden="true" />
            {aktif ? 'Aktif' : 'Nonaktif'}
        </span>
    );
}
