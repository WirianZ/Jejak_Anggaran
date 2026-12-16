import { Cpu, Eye } from 'lucide-react';
import Avatar from '../../../components/ui/avatar';
import { aksiLihat } from '../../../components/ui/aksi';
import { PERAN, StatusPill } from './userbadges';
import { maskNik, tanggalSingkat } from './helpers';

// Satu akun ditampilkan sebagai kartu pengenal (ringkas, 3 kolom di desktop).
export default function KartuIdentitas({ u, onDetail, jeda = 0 }) {
    const p = PERAN[u.peran] ?? PERAN.warga;
    const Ikon = p.ikon;

    return (
        <li className="hero-in group" style={{ '--d': `${jeda}ms` }}>
            <article
                className={`relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-200 hover:shadow-md ${
                    u.aktif ? p.garis : 'border-dashed border-slate-300'
                }`}
            >
                <div className={`flex items-center justify-between px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white ${u.aktif ? p.aksen : 'bg-slate-400'}`}>
                    <span className="inline-flex items-center gap-1.5">
                        <Ikon className="h-3 w-3" aria-hidden="true" />
                        Kartu {p.label}
                    </span>
                    <span className="h-1.5 w-9 rounded-full bg-black/20 shadow-[inset_0_1px_2px_rgb(0_0_0/0.3)]" aria-hidden="true" />
                </div>

                <div className={`kartu-id-pola pointer-events-none absolute -bottom-6 -right-6 h-36 w-36 opacity-[0.1] ${u.aktif ? p.pola : 'text-slate-400'}`} aria-hidden="true" />

                {!u.aktif && (
                    <span
                        className="pointer-events-none absolute right-3 top-10 -rotate-6 rounded border-2 border-slate-400/70 px-1.5 py-0.5 text-[9.5px] font-extrabold tracking-[0.16em] text-slate-400/80"
                        aria-hidden="true"
                    >
                        NONAKTIF
                    </span>
                )}

                <div className="relative flex flex-1 flex-col p-3.5">
                    <div className="flex items-center gap-3">
                        <Avatar
                            nama={u.nama}
                            foto={u.foto}
                            className={`h-12 w-12 rounded-xl! text-sm ring-2 ring-offset-2 ring-offset-white ${p.cincin} ${p.avatar} ${u.aktif ? '' : 'opacity-60 grayscale'}`}
                        />
                        <div className="min-w-0">
                            <h3 className={`truncate text-sm font-bold tracking-tight ${u.aktif ? 'text-slate-900' : 'text-slate-500'}`}>{u.nama}</h3>
                            <p className="truncate text-[11px] text-slate-500">{u.email ?? 'Belum ada email'}</p>
                            {u.peran === 'pegawai' && u.jabatan && <p className="mt-0.5 truncate text-[10.5px] font-semibold text-violet-600">{u.jabatan}</p>}
                        </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-slate-200/70 bg-slate-50/80 px-3 py-2">
                        <div className="min-w-0">
                            <p className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-slate-400">NIK</p>
                            <p className="truncate font-mono text-xs font-semibold tracking-wider text-slate-800">{maskNik(u.nik)}</p>
                        </div>
                        <Cpu className="h-5 w-5 shrink-0 text-slate-300" strokeWidth={1.5} aria-hidden="true" />
                    </div>

                    <div className="mt-auto flex items-end justify-between gap-2 pt-3">
                        <div className="min-w-0 space-y-1">
                            <StatusPill aktif={u.aktif} />
                            <p className="truncate text-[11px] text-slate-500">
                                <span className="font-semibold text-slate-700">{tanggalSingkat(u.terdaftar)}</span>
                                {u.terdaftarRelatif && <span className="text-slate-400"> · {u.terdaftarRelatif}</span>}
                            </p>
                        </div>
                        <button type="button" onClick={() => onDetail(u)} aria-label={`Detail ${u.nama}`} title="Lihat detail" className={aksiLihat}>
                            <Eye className="h-4 w-4" aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </article>
        </li>
    );
}
