import { Link } from '@inertiajs/react';
import { Briefcase, Mail, ShieldCheck } from 'lucide-react';
import { ambilInisial } from '../shared/format';

const Baris = ({ ikon: Ikon, label, nilai }) => (
    <div className="flex items-center gap-2 text-[13px]">
        <Ikon className="h-4 w-4 shrink-0 text-[#7C8CA0]" aria-hidden="true" />
        <span className="sr-only">{label}:</span>
        {nilai ? <span className="truncate font-medium text-body">{nilai}</span> : <span className="text-muted" title="Belum dikirim server">—</span>}
    </div>
);

// Kartu profil pegawai. email, jabatan, dan status diisi dari server; bila kosong tampil "—".
export default function ProfileCard({ pegawai }) {
    const aktif = pegawai.status === 'aktif';

    return (
        <section aria-label="Profil pegawai" className="flex flex-col justify-center rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-4">
                    <span className="grid h-[72px] w-[72px] shrink-0 place-items-center rounded-full bg-cta text-3xl font-bold text-white" aria-hidden="true">
                        {ambilInisial(pegawai.nama)}
                    </span>
                    <div className="min-w-0 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                            <h2 className="truncate text-xl font-bold tracking-[-0.01em] text-navy">{pegawai.nama}</h2>
                            {pegawai.status && (
                                <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${aktif ? 'bg-[#ECFDF3] text-[#15803D]' : 'bg-surface text-body ring-1 ring-line'}`}>
                                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                                    {aktif ? 'Akun Aktif' : 'Akun Nonaktif'}
                                </span>
                            )}
                        </div>
                        <Baris ikon={Briefcase} label="Jabatan" nilai={pegawai.jabatan ?? pegawai.role} />
                        <Baris ikon={Mail} label="Email" nilai={pegawai.email} />
                    </div>
                </div>

                <Link
                    href="/profile"
                    className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl border border-cta bg-cta px-5 text-sm font-semibold text-white transition-colors hover:border-cta-hover hover:bg-cta-hover focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                    Lihat Profil
                </Link>
            </div>
        </section>
    );
}
