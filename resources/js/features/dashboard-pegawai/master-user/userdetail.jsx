import { useState } from 'react';
import { router, useForm } from '@inertiajs/react';
import { Eye, EyeOff, Pencil, Power } from 'lucide-react';
import Avatar from '../../../components/ui/avatar';
import Select2 from '../../../components/ui/select2';
import { PERAN, RoleBadge, StatusPill } from './userbadges';
import { nilai, tanggalPanjang } from './helpers';

const URL_BASE = '/dashboard/pegawai/master-user';
const JENIS_KELAMIN = { L: 'Laki-laki', P: 'Perempuan', 'Laki-laki': 'Laki-laki', Perempuan: 'Perempuan' };

function Baris({ label, children, penuh = false }) {
    return (
        <div className={penuh ? 'sm:col-span-2' : ''}>
            <dt className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">{label}</dt>
            <dd className="mt-0.5 break-words text-xs font-semibold text-slate-800 sm:text-[13px]">{children}</dd>
        </div>
    );
}

// Isi dialog detail pengguna + ubah data/status akun.
export default function DetailPengguna({ u, onNotify, onTutup }) {
    const [lihatNik, setLihatNik] = useState(false);
    const [modeEdit, setModeEdit] = useState(false);
    const [prosesStatus, setProsesStatus] = useState(false);

    const form = useForm({
        nama: u.nama ?? '',
        email: u.email ?? '',
        no_hp: u.detail?.no_hp ?? '',
        jabatan: u.jabatan ?? '',
        status: u.aktif ? 'aktif' : 'nonaktif',
    });

    const d = u.detail;
    const p = PERAN[u.peran] ?? PERAN.warga;
    const ttl = [d.tempat_lahir, tanggalPanjang(d.tanggal_lahir) === '-' ? null : tanggalPanjang(d.tanggal_lahir)].filter(Boolean).join(', ');

    const toggleStatus = () => {
        setProsesStatus(true);
        router.patch(`${URL_BASE}/${u.id}/status`, {}, {
            preserveScroll: true,
            onSuccess: (page) => {
                const flash = page.props?.flash;
                if (flash?.galat) onNotify?.(flash.galat, 'galat');
                else onNotify?.(flash?.sukses || 'Status akun diperbarui.', 'sukses');
            },
            onError: (errs) => onNotify?.(Object.values(errs)[0] || 'Gagal mengubah status.', 'galat'),
            onFinish: () => setProsesStatus(false),
        });
    };

    const simpan = (e) => {
        e.preventDefault();
        form.put(`${URL_BASE}/${u.id}`, {
            preserveScroll: true,
            onSuccess: (page) => {
                const flash = page.props?.flash;
                if (flash?.galat) {
                    onNotify?.(flash.galat, 'galat');
                    return;
                }
                onNotify?.(flash?.sukses || 'Data akun berhasil diperbarui.', 'sukses');
                setModeEdit(false);
            },
            onError: (errs) => onNotify?.(Object.values(errs)[0] || 'Gagal menyimpan perubahan.', 'galat'),
        });
    };

    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                    <Avatar nama={u.nama} foto={u.foto} className={`h-14 w-14 text-lg ring-2 ring-offset-2 ring-offset-white ${p.cincin} ${p.avatar}`} />
                    <div className="min-w-0">
                        <p className="truncate text-base font-extrabold tracking-tight text-slate-900">{u.nama}</p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                            <RoleBadge peran={u.peran} />
                            <StatusPill aktif={u.aktif} />
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-1.5">
                    <button
                        type="button"
                        onClick={() => setModeEdit((v) => !v)}
                        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                    >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        {modeEdit ? 'Batal' : 'Edit'}
                    </button>
                    <button
                        type="button"
                        disabled={prosesStatus}
                        onClick={toggleStatus}
                        className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition-colors disabled:opacity-60 ${
                            u.aktif
                                ? 'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100'
                                : 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                        }`}
                    >
                        <Power className="h-3.5 w-3.5" aria-hidden="true" />
                        {u.aktif ? 'Nonaktifkan' : 'Aktifkan'}
                    </button>
                </div>
            </div>

            {modeEdit ? (
                <form onSubmit={simpan} className="mt-4 space-y-3 rounded-xl border border-slate-200/80 bg-slate-50/60 p-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                        <label className="block space-y-1 sm:col-span-2">
                            <span className="text-xs font-semibold text-slate-700">Nama lengkap</span>
                            <input required value={form.data.nama} onChange={(e) => form.setData('nama', e.target.value)} className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                        </label>
                        <label className="block space-y-1">
                            <span className="text-xs font-semibold text-slate-700">Email</span>
                            <input type="email" value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                        </label>
                        <label className="block space-y-1">
                            <span className="text-xs font-semibold text-slate-700">No. HP</span>
                            <input inputMode="tel" value={form.data.no_hp} onChange={(e) => form.setData('no_hp', e.target.value)} className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 font-mono text-xs text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                        </label>
                        {u.peran === 'pegawai' && (
                            <label className="block space-y-1">
                                <span className="text-xs font-semibold text-slate-700">Jabatan</span>
                                <input value={form.data.jabatan} onChange={(e) => form.setData('jabatan', e.target.value)} className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                            </label>
                        )}
                        <div className="space-y-1">
                            <span className="block text-xs font-semibold text-slate-700">Status akun</span>
                            <Select2
                                value={form.data.status}
                                onChange={(v) => form.setData('status', v)}
                                options={[{ value: 'aktif', label: 'Aktif' }, { value: 'nonaktif', label: 'Nonaktif' }]}
                                triggerClassName="bg-white"
                            />
                        </div>
                    </div>
                    <div className="flex justify-end gap-2 pt-1">
                        <button type="button" onClick={() => setModeEdit(false)} className="inline-flex h-8 items-center rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50">Batal</button>
                        <button type="submit" disabled={form.processing} className="inline-flex h-8 items-center rounded-lg bg-blue-600 px-3.5 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-60">
                            {form.processing ? 'Menyimpan…' : 'Simpan'}
                        </button>
                    </div>
                </form>
            ) : (
                <dl className="mt-4 grid gap-x-5 gap-y-3.5 rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 sm:grid-cols-2">
                    <Baris label="NIK" penuh>
                        <span className="inline-flex items-center gap-2">
                            <span className="font-mono tracking-wide">{lihatNik ? nilai(u.nik) : nilai(u.nik).replace(/\d(?=\d{4})/g, '•')}</span>
                            {u.nik && (
                                <button
                                    type="button"
                                    onClick={() => setLihatNik((v) => !v)}
                                    aria-label={lihatNik ? 'Sembunyikan NIK' : 'Tampilkan NIK'}
                                    title={lihatNik ? 'Sembunyikan NIK' : 'Tampilkan NIK'}
                                    aria-pressed={lihatNik}
                                    className="grid h-6 w-6 place-items-center rounded-md text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
                                >
                                    {lihatNik ? <EyeOff className="h-3.5 w-3.5" aria-hidden="true" /> : <Eye className="h-3.5 w-3.5" aria-hidden="true" />}
                                </button>
                            )}
                        </span>
                    </Baris>
                    <Baris label="No. KK"><span className="font-mono">{nilai(d.no_kk)}</span></Baris>
                    <Baris label="No. HP"><span className="font-mono">{nilai(d.no_hp)}</span></Baris>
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
            )}
            {onTutup && (
                <div className="mt-4 flex justify-end">
                    <button type="button" onClick={onTutup} className="inline-flex h-8 items-center rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 hover:bg-slate-50">Tutup</button>
                </div>
            )}
        </div>
    );
}
