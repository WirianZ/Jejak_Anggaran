import { useEffect, useId, useRef, useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { BriefcaseBusiness, ChevronDown, Search, SearchX, User, Users, X } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import Dialog from '../../../components/ui/dialog';
import EmptyState from '../../../components/ui/emptystate';
import UserStats from '../../../features/dashboard-pegawai/master-user/userstats';
import UserPagination from '../../../features/dashboard-pegawai/master-user/userpagination';
import DetailPengguna from '../../../features/dashboard-pegawai/master-user/userdetail';
import KartuIdentitas from '../../../features/dashboard-pegawai/master-user/kartuidentitas';
import LatarRegistri from '../../../features/dashboard-pegawai/master-user/latarregistri';
import { PERAN } from '../../../features/dashboard-pegawai/master-user/userbadges';

const URL_DAFTAR = '/dashboard/pegawai/master-user';

const tombolReset =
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

// Pengganti kepala tabel yang bisa diklik: empat pilihan urutan, memakai parameter urut/arah yang sama dengan sebelumnya.
const OPSI_URUT = [
    { id: 'terbaru', label: 'Terbaru', urut: 'tanggal', arah: 'desc' },
    { id: 'terlama', label: 'Terlama', urut: 'tanggal', arah: 'asc' },
    { id: 'az', label: 'Nama A–Z', urut: 'nama', arah: 'asc' },
    { id: 'za', label: 'Nama Z–A', urut: 'nama', arah: 'desc' },
];

// Master User: daftar semua akun (warga dan pegawai desa) sebagai kartu identitas. Cari, saring, urut, dan halaman
// diproses di server (lihat MasterUserController@index). Halaman ini hanya menampilkan data; belum ada ubah/hapus akun.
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

    const peran = filter.peran ?? 'semua';
    const status = filter.status ?? 'semua';
    const urutAktif = OPSI_URUT.find((o) => o.urut === filter.urut && o.arah === filter.arah)?.id ?? 'terbaru';
    const adaFilter = kata !== '' || peran !== 'semua' || status !== 'semua';
    const reset = () => {
        setKata('');
        router.get(URL_DAFTAR, {}, { preserveState: true, replace: true });
    };

    return (
        <>
            <Head title="Master User - Praja Hub" />
            <EmployeeLayout aktif="master-user" judul="Master User" latar={<LatarRegistri />}>
                <header>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-cta">Manajemen</p>
                    <h1 className="mt-1 text-2xl font-extrabold tracking-[-0.02em] text-navy sm:text-[28px]">Master User</h1>
                    <p className="mt-1 text-sm text-body">Kelola data, peran, dan status akun warga serta pegawai desa.</p>
                </header>

                <UserStats statistik={statistik} />

                <section aria-label="Daftar pengguna" className="space-y-4">
                    <div className="space-y-4 rounded-3xl border border-white bg-white/85 p-5 shadow-sm backdrop-blur sm:p-6">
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

                        <div className="-mx-1 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                            <div className="flex w-max items-center gap-2" role="group" aria-label="Urutkan pengguna">
                                <span className="text-xs font-semibold text-body">Urutkan</span>
                                {OPSI_URUT.map((o) => {
                                    const on = urutAktif === o.id;
                                    return (
                                        <button
                                            key={o.id}
                                            type="button"
                                            aria-pressed={on}
                                            onClick={() => muat({ urut: o.urut, arah: o.arah })}
                                            className={`whitespace-nowrap rounded-lg border px-3 py-1 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${
                                                on ? 'border-navy bg-navy text-white' : 'border-line bg-white text-navy hover:border-primary'
                                            }`}
                                        >
                                            {o.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {pengguna.length === 0 ? (
                        <div className="rounded-3xl border border-white bg-white/85 shadow-sm backdrop-blur">
                            <EmptyState
                                ikon={adaFilter ? SearchX : Users}
                                judul={adaFilter ? 'Pengguna tidak ditemukan' : 'Belum ada pengguna'}
                                deskripsi={adaFilter ? 'Coba kata kunci lain atau ubah filter.' : 'Akun warga dan pegawai akan muncul di sini.'}
                                aksi={adaFilter && <button type="button" onClick={reset} className={tombolReset}>Atur ulang</button>}
                            />
                        </div>
                    ) : (
                        <>
                            <ul className="grid gap-4 md:grid-cols-2">
                                {pengguna.map((u, i) => (
                                    <KartuIdentitas key={u.id} u={u} onDetail={setDipilih} jeda={i * 45} />
                                ))}
                            </ul>

                            <div className="overflow-hidden rounded-2xl border border-white bg-white/85 shadow-sm backdrop-blur">
                                <UserPagination
                                    halaman={paginasi.halaman}
                                    jumlahHalaman={paginasi.jumlahHalaman}
                                    total={paginasi.total}
                                    ukuran={paginasi.ukuran}
                                    onHalaman={(n) => muat({ page: n })}
                                />
                            </div>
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
