import { Cpu, Eye } from 'lucide-react';
import Avatar from '../../../components/ui/avatar';
import { PERAN, StatusPill } from './userbadges';
import { maskNik, tanggalSingkat } from './helpers';

const tombolDetail =
    'inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-white px-3 text-[13px] font-semibold text-navy transition-colors hover:border-primary hover:bg-soft focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary';

// Satu akun ditampilkan sebagai kartu pengenal: pita peran di atas (dengan lubang tali), foto, nama, nomor NIK
// bergaya nomor kartu, lalu status dan tombol detail. Akun nonaktif tampil pudar dengan cap "NONAKTIF".
export default function KartuIdentitas({ u, onDetail, jeda = 0 }) {
    const p = PERAN[u.peran] ?? PERAN.warga;
    const Ikon = p.ikon;

    return (
        <li className="hero-in group" style={{ '--d': `${jeda}ms` }}>
            <article
                className={`relative h-full overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-300 motion-safe:group-hover:-translate-y-1 group-hover:shadow-lg ${
                    u.aktif ? p.garis : 'border-dashed border-[#CBD5E1]'
                }`}
            >
                <div className={`flex items-center justify-between px-4 py-2 text-[10.5px] font-bold uppercase tracking-[0.16em] text-white ${u.aktif ? p.aksen : 'bg-[#94A3B8]'}`}>
                    <span className="inline-flex items-center gap-1.5">
                        <Ikon className="h-3.5 w-3.5" aria-hidden="true" />
                        Kartu {p.label}
                    </span>
                    <span className="h-2 w-12 rounded-full bg-black/25 shadow-[inset_0_1px_2px_rgb(0_0_0/0.35)]" aria-hidden="true" />
                </div>

                <div className={`kartu-id-pola pointer-events-none absolute -bottom-6 -right-6 h-44 w-44 opacity-[0.13] ${u.aktif ? p.pola : 'text-[#94A3B8]'}`} aria-hidden="true" />

                {!u.aktif && (
                    <span
                        className="pointer-events-none absolute right-4 top-12 -rotate-6 rounded-md border-2 border-[#94A3B8] px-2 py-0.5 text-[11px] font-extrabold tracking-[0.18em] text-[#94A3B8]"
                        aria-hidden="true"
                    >
                        NONAKTIF
                    </span>
                )}

                <div className="relative p-4 sm:p-5">
                    <div className="flex items-center gap-4">
                        <Avatar
                            nama={u.nama}
                            foto={u.foto}
                            className={`h-16 w-16 rounded-2xl! text-lg ring-2 ring-offset-2 ring-offset-white ${p.cincin} ${p.avatar} ${u.aktif ? '' : 'opacity-60 grayscale'}`}
                        />
                        <div className="min-w-0">
                            <h3 className={`truncate text-base font-bold tracking-[-0.01em] ${u.aktif ? 'text-navy' : 'text-body'}`}>{u.nama}</h3>
                            <p className="truncate text-xs text-body">{u.email ?? 'Belum ada email'}</p>
                            {u.peran === 'pegawai' && u.jabatan && <p className="mt-1 truncate text-[11px] font-semibold text-[#5B33C4]">{u.jabatan}</p>}
                        </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-surface/80 px-3.5 py-2.5 ring-1 ring-line">
                        <div className="min-w-0">
                            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-body">NIK</p>
                            <p className="truncate font-mono text-[15px] font-medium tracking-[0.1em] text-navy">{maskNik(u.nik)}</p>
                        </div>
                        <Cpu className="h-7 w-7 shrink-0 text-[#CBD5E1]" strokeWidth={1.4} aria-hidden="true" />
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <div className="min-w-0 space-y-1.5">
                            <StatusPill aktif={u.aktif} />
                            <p className="text-xs text-body">
                                Terdaftar <span className="font-semibold text-navy">{tanggalSingkat(u.terdaftar)}</span>
                                {u.terdaftarRelatif && <span className="block text-[11px]">{u.terdaftarRelatif}</span>}
                            </p>
                        </div>
                        <button type="button" onClick={() => onDetail(u)} className={tombolDetail}>
                            <Eye className="h-4 w-4" aria-hidden="true" />
                            Detail<span className="sr-only"> {u.nama}</span>
                        </button>
                    </div>
                </div>
            </article>
        </li>
    );
}
