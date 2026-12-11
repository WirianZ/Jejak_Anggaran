import { Link } from '@inertiajs/react';
import { CircleHelp, FileSearch, Files, Landmark, Map, Users } from 'lucide-react';
import { panel } from './gaya';

const BASE = '/dashboard/pegawai';

// Pintasan ke halaman yang paling sering dibuka. "Proses Pengajuan" membuka Manajemen Surat yang sudah
// disaring ke pengajuan baru, dan menampilkan jumlah yang menunggu.
export default function QuickActions({ menunggu = 0 }) {
    const item = [
        { label: 'Proses Pengajuan', ket: 'Verifikasi surat warga', href: `${BASE}/manajemen-surat?status=diajukan`, ikon: FileSearch, warna: 'bg-[#DBEAFE] text-[#1D4ED8]', lencana: menunggu },
        { label: 'Jenis Surat', ket: 'Kelola layanan surat', href: `${BASE}/master-jenis-surat`, ikon: Files, warna: 'bg-[#CFFAFE] text-[#0E7490]' },
        { label: 'Master User', ket: 'Akun warga dan pegawai', href: `${BASE}/master-user`, ikon: Users, warna: 'bg-[#EDE9FE] text-[#5B33C4]' },
        { label: 'Wilayah Dusun', ket: 'Dusun, RT, dan RW', href: `${BASE}/wilayah-dusun`, ikon: Map, warna: 'bg-[#CCFBF1] text-[#0F766E]' },
        { label: 'Profil Desa', ket: 'Identitas dan pemerintahan', href: `${BASE}/profil-desa`, ikon: Landmark, warna: 'bg-[#FEF3C7] text-[#92400E]' },
        { label: 'FAQ', ket: 'Pertanyaan umum warga', href: `${BASE}/faq`, ikon: CircleHelp, warna: 'bg-[#FCE7F3] text-[#BE185D]' },
    ];

    return (
        <section aria-label="Pintasan" className={`${panel} p-5 sm:p-6`}>
            <h2 className="text-lg font-bold tracking-[-0.01em] text-navy">Pintasan</h2>
            <p className="text-[13px] text-body">Langsung ke halaman yang sering dipakai.</p>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {item.map(({ label, ket, href, ikon: Ikon, warna, lencana }) => (
                    <li key={label}>
                        <Link href={href} className="group relative flex items-center gap-3 rounded-2xl border border-line bg-white/80 p-3 transition-all hover:-translate-y-0.5 hover:border-primary hover:bg-white hover:shadow-md focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary">
                            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-transform group-hover:scale-110 ${warna}`}><Ikon className="h-5 w-5" aria-hidden="true" /></span>
                            <span className="min-w-0">
                                <span className="block truncate text-sm font-bold text-navy">{label}</span>
                                <span className="block truncate text-xs text-body">{ket}</span>
                            </span>
                            {lencana > 0 && <span className="absolute right-2.5 top-2.5 rounded-full bg-[#F59E0B] px-1.5 text-[11px] font-bold text-white" aria-label={`${lencana} menunggu`}>{lencana > 99 ? '99+' : lencana}</span>}
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
