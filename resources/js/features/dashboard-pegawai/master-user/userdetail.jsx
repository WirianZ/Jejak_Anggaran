import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import Avatar from '../../../components/ui/avatar';
import { PERAN, RoleBadge, StatusPill } from './userbadges';
import { nilai, tanggalPanjang } from './helpers';

const JENIS_KELAMIN = { L: 'Laki-laki', P: 'Perempuan' };

function Baris({ label, children, penuh = false }) {
    return (
        <div className={penuh ? 'sm:col-span-2' : ''}>
            <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-body">{label}</dt>
            <dd className="mt-1 break-words text-sm font-medium text-navy">{children}</dd>
        </div>
    );
}

// Isi dialog detail pengguna. Dipakai di dalam <Dialog> (components/ui/dialog.jsx).
export default function DetailPengguna({ u }) {
    const [lihatNik, setLihatNik] = useState(false);
    const d = u.detail;
    const p = PERAN[u.peran] ?? PERAN.warga;
    const ttl = [d.tempat_lahir, tanggalPanjang(d.tanggal_lahir) === '-' ? null : tanggalPanjang(d.tanggal_lahir)].filter(Boolean).join(', ');

    return (
        <div>
            <div className="flex items-center gap-4">
                <Avatar nama={u.nama} foto={u.foto} className={`h-16 w-16 text-xl ring-2 ring-offset-2 ring-offset-white ${p.cincin} ${p.avatar}`} />
                <div className="min-w-0">
                    <p className="truncate text-lg font-bold tracking-[-0.01em] text-navy">{u.nama}</p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        <RoleBadge peran={u.peran} />
                        <StatusPill aktif={u.aktif} />
                    </div>
                </div>
            </div>

            <dl className="mt-5 grid gap-x-6 gap-y-4 border-t border-line pt-5 sm:grid-cols-2">
                <Baris label="NIK" penuh>
                    <span className="inline-flex items-center gap-2">
                        <span className="font-mono tracking-wide">{lihatNik ? nilai(u.nik) : nilai(u.nik).replace(/\d(?=\d{4})/g, '•')}</span>
                        {u.nik && (
                            <button
                                type="button"
                                onClick={() => setLihatNik((v) => !v)}
                                aria-label={lihatNik ? 'Sembunyikan NIK' : 'Tampilkan NIK'}
                                aria-pressed={lihatNik}
                                className="grid h-7 w-7 place-items-center rounded-lg text-body transition-colors hover:bg-surface hover:text-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                                {lihatNik ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                            </button>
                        )}
                    </span>
                </Baris>
                <Baris label="No. KK"><span className="font-mono">{nilai(d.no_kk)}</span></Baris>
                <Baris label="No. HP">{nilai(d.no_hp)}</Baris>
                <Baris label="Email">{nilai(u.email)}</Baris>
                <Baris label="Terdaftar">{tanggalPanjang(u.terdaftar)}</Baris>
                {u.peran === 'pegawai' && <Baris label="Jabatan">{nilai(u.jabatan)}</Baris>}
                <Baris label="Jenis kelamin">{nilai(JENIS_KELAMIN[d.jenis_kelamin] ?? d.jenis_kelamin)}</Baris>
                <Baris label="Tempat, tanggal lahir">{nilai(ttl)}</Baris>
                <Baris label="Agama">{nilai(d.agama)}</Baris>
                <Baris label="Pekerjaan">{nilai(d.pekerjaan)}</Baris>
                <Baris label="Status pernikahan">{nilai(d.status_nikah)}</Baris>
                <Baris label="Alamat" penuh>{nilai(d.alamat)}</Baris>
            </dl>
        </div>
    );
}
