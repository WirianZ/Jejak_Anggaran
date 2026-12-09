import { useEffect, useId, useRef, useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { ArrowDown, ArrowUp, ArrowUpDown, BriefcaseBusiness, ChevronDown, Eye, Search, SearchX, User, Users, X } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import Avatar from '../../../components/ui/avatar';
import Dialog from '../../../components/ui/dialog';
import EmptyState from '../../../components/ui/emptystate';
import UserStats from '../../../features/dashboard-pegawai/master-user/userstats';
import UserPagination from '../../../features/dashboard-pegawai/master-user/userpagination';
import DetailPengguna from '../../../features/dashboard-pegawai/master-user/userdetail';
import { PERAN, RoleBadge, StatusPill } from '../../../features/dashboard-pegawai/master-user/userbadges';
import { maskNik, tanggalSingkat } from '../../../features/dashboard-pegawai/master-user/helpers';

const URL_DAFTAR = '/dashboard/pegawai/master-user';

const tombolDetail =
    'inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-white px-3 text-[13px] font-semibold text-navy transition-colors hover:border-primary hover:bg-soft focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary';

const TAB_PERAN = [
    { id: 'semua', label: 'Semua', ikon: Users, kunci: 'total', aktif: 'border-navy bg-navy text-white' },
    { id: '1', label: 'Warga', ikon: User, kunci: 'warga', aktif: PERAN.warga.tabAktif },
    { id: '2', label: 'Pegawai', ikon: BriefcaseBusiness, kunci: 'pegawai', aktif: PERAN.pegawai.tabAktif },
];

const OPSI_STATUS = [
    { value: 'semua', label: 'Semua status' },
    { value: 'aktif', label: 'Hanya aktif' },
    { value: 'nonaktif', label: 'Hanya nonaktif' },
];

function KepalaUrut({ label, kunci, filter, onUrut, className = '' }) {
    const sedang = filter.urut === kunci;
    const Ikon = !sedang ? ArrowUpDown : filter.arah === 'asc' ? ArrowUp : ArrowDown;
    return (
        <th scope="col" aria-sort={sedang ? (filter.arah === 'asc' ? 'ascending' : 'descending') : 'none'} className={`py-3 font-semibold ${className}`}>
            <button
                type="button"
                onClick={() => onUrut(kunci)}
                className={`inline-flex items-center gap-1.5 rounded-md uppercase tracking-[0.06em] transition-colors hover:text-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${sedang ? 'text-navy' : ''}`}
            >
                {label}
                <Ikon className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
        </th>
    );
}

function Pengguna({ u, ukuran = 'h-11 w-11 text-sm' }) {
    const p = PERAN[u.peran] ?? PERAN.warga;
    return (
        <div className="flex min-w-0 items-center gap-3">
            <Avatar nama={u.nama} foto={u.foto} className={`${ukuran} ring-2 ring-offset-2 ring-offset-white ${p.cincin} ${p.avatar} ${u.aktif ? '' : 'opacity-60 grayscale'}`} />
            <div className="min-w-0">
                <p className="truncate font-semibold text-navy">{u.nama}</p>
                <p className="truncate text-xs text-body">{u.email ?? 'Belum ada email'}</p>
            </div>
        </div>
    );
}

// Master User: daftar semua akun (warga dan pegawai desa). Cari, saring, urut, dan halaman diproses di server
// (lihat MasterUserController@index). Halaman ini hanya menampilkan data; belum ada ubah/hapus akun.
export default function MasterUser({ pengguna, paginasi, filter, statistik }) {
    const [kata, setKata] = useState(filter.q ?? '');
    const [dipilih, setDipilih] = useState(null);
    const idStatus = useId();

    const muat = (ubah) => {
        const params = { q: kata, peran: filter.peran, status: filter.status, urut: filter.urut, arah: filter.arah, ...ubah };
        Object.keys(params).forEach((k) => {
            if (params[k] == null || params[k] === '' || params[k] === 'semua') delete params[k];
        });
        if (params.urut === 'tanggal' && params.arah === 'desc') {
            delete params.urut;
            delete params.arah;
        }
        router.get(URL_DAFTAR, params, { preserveState: true, preserveScroll: true, replace: true });
    };

    // Pencarian dikirim setelah berhenti mengetik sebentar.
    const awal = useRef(true);
    useEffect(() => {
        if (awal.current) {
            awal.current = false;
            return;
        }
        const t = setTimeout(() => {
            if (kata !== (filter.q ?? '')) muat({ q: kata });
        }, 350);
        return () => clearTimeout(t);
    }, [kata]);

    const urutPer = (kunci) => {
        if (filter.urut === kunci) muat({ arah: filter.arah === 'asc' ? 'desc' : 'asc' });
        else muat({ urut: kunci, arah: kunci === 'nama' ? 'asc' : 'desc' });
    };

    const peran = filter.peran ?? 'semua';
    const status = filter.status ?? 'semua';
    const adaFilter = kata !== '' || peran !== 'semua' || status !== 'semua';
    const reset = () => {
        setKata('');
        router.get(URL_DAFTAR, {}, { preserveState: true, replace: true });
    };

    return (
        <>
            <Head title="Master User - Praja Hub" />
            <EmployeeLayout aktif="master-user" judul="Master User">
                <header>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-cta">Manajemen</p>
                    <h1 className="mt-1 text-2xl font-extrabold tracking-[-0.02em] text-navy sm:text-[28px]">Master User</h1>
                    <p className="mt-1 text-sm text-body">Kelola data, peran, dan status akun warga serta pegawai desa.</p>
                </header>

                <UserStats statistik={statistik} />

                <section aria-label="Daftar pengguna" className="rounded-2xl border border-line bg-white shadow-sm">
                    <div className="space-y-4 p-5 sm:p-6">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <h2 className="text-lg font-bold tracking-[-0.01em] text-navy">Daftar Pengguna</h2>
                                <p className="mt-0.5 text-[13px] text-body">Cari dan kelola akun yang terdaftar di Praja Hub.</p>
                            </div>
                            <span className="rounded-full bg-soft px-3 py-1 text-xs font-semibold text-cta">{paginasi.total.toLocaleString('id-ID')} pengguna</span>
                        </div>

                        <div className="-mx-1 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                            <div className="flex w-max gap-2" role="group" aria-label="Saring menurut peran">
                                {TAB_PERAN.map((t) => {
                                    const on = peran === t.id;
                                    const Ikon = t.ikon;
                                    return (
                                        <button
                                            key={t.id}
                                            type="button"
                                            aria-pressed={on}
                                            onClick={() => muat({ peran: t.id })}
                                            className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${
                                                on ? t.aktif : 'border-line bg-white text-navy hover:border-primary'
                                            }`}
                                        >
                                            <Ikon className="h-4 w-4" aria-hidden="true" />
                                            {t.label}
                                            <span className={`rounded-full px-1.5 text-[11px] ${on ? 'bg-white/20' : 'bg-surface text-body'}`}>{statistik[t.kunci]}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <div className="relative flex-1">
                                <label htmlFor="cari-user" className="sr-only">Cari pengguna</label>
                                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-body" aria-hidden="true" />
                                <input
                                    id="cari-user"
                                    type="search"
                                    value={kata}
                                    onChange={(e) => setKata(e.target.value)}
                                    placeholder="Cari nama, email, atau NIK"
                                    autoComplete="off"
                                    className="h-10 w-full rounded-xl border border-line bg-surface pl-10 pr-9 text-sm text-navy placeholder:text-[#94A3B8] transition-colors hover:border-primary focus:border-primary-dark focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-primary/30 [&::-webkit-search-cancel-button]:hidden"
                                />
                                {kata && (
                                    <button type="button" onClick={() => setKata('')} aria-label="Hapus pencarian" className="absolute right-1.5 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-lg text-body hover:bg-white hover:text-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                                        <X className="h-4 w-4" aria-hidden="true" />
                                    </button>
                                )}
                            </div>
                            <div className="relative sm:w-48">
                                <label htmlFor={idStatus} className="sr-only">Saring status akun</label>
                                <select
                                    id={idStatus}
                                    value={status}
                                    onChange={(e) => muat({ status: e.target.value })}
                                    className="h-10 w-full appearance-none rounded-xl border border-line bg-surface pl-3.5 pr-9 text-sm font-medium text-navy transition-colors hover:border-primary focus:border-primary-dark focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-primary/30"
                                >
                                    {OPSI_STATUS.map((o) => (
                                        <option key={o.value} value={o.value}>{o.label}</option>
                                    ))}
                                </select>
                                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-body" aria-hidden="true" />
                            </div>
                        </div>
                    </div>

                    {pengguna.length === 0 ? (
                        <EmptyState
                            ikon={adaFilter ? SearchX : Users}
                            judul={adaFilter ? 'Pengguna tidak ditemukan' : 'Belum ada pengguna'}
                            deskripsi={adaFilter ? 'Coba kata kunci lain atau ubah filter.' : 'Akun warga dan pegawai akan muncul di sini.'}
                            aksi={adaFilter && <button type="button" onClick={reset} className={tombolDetail}>Atur ulang</button>}
                        />
                    ) : (
                        <>
                            <div className="hidden overflow-x-auto md:block">
                                <table className="w-full text-left text-sm">
                                    <caption className="sr-only">Daftar pengguna Praja Hub</caption>
                                    <thead className="border-y border-line bg-surface text-xs uppercase tracking-[0.06em] text-body">
                                        <tr>
                                            <KepalaUrut label="Pengguna" kunci="nama" filter={filter} onUrut={urutPer} className="pl-6 pr-3" />
                                            <th scope="col" className="px-3 py-3 font-semibold">NIK</th>
                                            <th scope="col" className="px-3 py-3 font-semibold">Peran</th>
                                            <th scope="col" className="px-3 py-3 font-semibold">Status</th>
                                            <KepalaUrut label="Terdaftar" kunci="tanggal" filter={filter} onUrut={urutPer} className="px-3" />
                                            <th scope="col" className="py-3 pl-3 pr-6 text-right font-semibold">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-line">
                                        {pengguna.map((u) => {
                                            const p = PERAN[u.peran] ?? PERAN.warga;
                                            return (
                                                <tr key={u.id} className="group transition-colors hover:bg-soft/50">
                                                    <td className="relative max-w-[18rem] py-3.5 pl-6 pr-3">
                                                        <span className={`absolute bottom-2.5 left-0 top-2.5 w-1 rounded-r-full opacity-0 transition-opacity group-hover:opacity-100 ${p.aksen}`} aria-hidden="true" />
                                                        <Pengguna u={u} />
                                                    </td>
                                                    <td className="px-3 py-3.5">
                                                        <span className="rounded-md bg-surface px-2 py-1 font-mono text-xs tracking-wide text-body ring-1 ring-line">{maskNik(u.nik)}</span>
                                                    </td>
                                                    <td className="px-3 py-3.5">
                                                        <RoleBadge peran={u.peran} />
                                                        {u.peran === 'pegawai' && u.jabatan && <p className="mt-1 text-[11px] text-body">{u.jabatan}</p>}
                                                    </td>
                                                    <td className="px-3 py-3.5"><StatusPill aktif={u.aktif} /></td>
                                                    <td className="whitespace-nowrap px-3 py-3.5">
                                                        <p className="font-medium text-navy">{tanggalSingkat(u.terdaftar)}</p>
                                                        {u.terdaftarRelatif && <p className="text-xs text-body">{u.terdaftarRelatif}</p>}
                                                    </td>
                                                    <td className="py-3.5 pl-3 pr-6 text-right">
                                                        <button type="button" onClick={() => setDipilih(u)} className={tombolDetail}>
                                                            <Eye className="h-4 w-4" aria-hidden="true" />
                                                            Detail<span className="sr-only"> {u.nama}</span>
                                                        </button>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>

                            <ul className="grid gap-3 border-t border-line p-4 md:hidden">
                                {pengguna.map((u) => {
                                    const p = PERAN[u.peran] ?? PERAN.warga;
                                    return (
                                        <li key={u.id} className="relative overflow-hidden rounded-2xl border border-line bg-white p-4 pl-5">
                                            <span className={`absolute inset-y-0 left-0 w-1 ${p.aksen}`} aria-hidden="true" />
                                            <Pengguna u={u} />
                                            <div className="mt-3 flex flex-wrap items-center gap-2">
                                                <RoleBadge peran={u.peran} />
                                                <StatusPill aktif={u.aktif} />
                                            </div>
                                            <div className="mt-3 flex items-center justify-between gap-3">
                                                <div className="min-w-0 text-xs text-body">
                                                    <p className="font-mono tracking-wide">{maskNik(u.nik)}</p>
                                                    <p className="mt-0.5">Terdaftar {tanggalSingkat(u.terdaftar)}</p>
                                                </div>
                                                <button type="button" onClick={() => setDipilih(u)} className={tombolDetail}>
                                                    <Eye className="h-4 w-4" aria-hidden="true" />
                                                    Detail<span className="sr-only"> {u.nama}</span>
                                                </button>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>

                            <UserPagination
                                halaman={paginasi.halaman}
                                jumlahHalaman={paginasi.jumlahHalaman}
                                total={paginasi.total}
                                ukuran={paginasi.ukuran}
                                onHalaman={(n) => muat({ page: n })}
                            />
                        </>
                    )}
                </section>

                <Dialog open={dipilih !== null} onClose={() => setDipilih(null)} judul="Detail pengguna" lebar="max-w-xl">
                    {dipilih && <DetailPengguna key={dipilih.id} u={dipilih} />}
                </Dialog>
            </EmployeeLayout>
        </>
    );
}
