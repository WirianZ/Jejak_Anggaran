import { useEffect, useRef, useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { BriefcaseBusiness, Plus, Search, SearchX, User, Users, X } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import Dialog from '../../../components/ui/dialog';
import EmptyState from '../../../components/ui/emptystate';
import FilterSelect from '../../../components/ui/filterselect';
import Select2 from '../../../components/ui/select2';
import ToastStack, { useToast } from '../../../components/ui/toast';
import UserStats from '../../../features/dashboard-pegawai/master-user/userstats';
import UserPagination from '../../../features/dashboard-pegawai/master-user/userpagination';
import DetailPengguna from '../../../features/dashboard-pegawai/master-user/userdetail';
import KartuIdentitas from '../../../features/dashboard-pegawai/master-user/kartuidentitas';
import LatarRegistri from '../../../features/dashboard-pegawai/master-user/latarregistri';
import { PERAN } from '../../../features/dashboard-pegawai/master-user/userbadges';

const URL_DAFTAR = '/dashboard/pegawai/master-user';

const tombolReset =
    'inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50/60 hover:text-blue-700 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30';

const TAB_PERAN = [
    { id: 'semua', label: 'Semua', ikon: Users, kunci: 'total', aktif: 'border-blue-600 bg-blue-600 text-white shadow-xs shadow-blue-600/20' },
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
    const [tambahBuka, setTambahBuka] = useState(false);
    const { toasts, tampil, tutup } = useToast();
    const formTambah = useForm({ nama: '', nik: '', peran: 'pegawai', jabatan: '', email: '', no_hp: '', password: '' });

    const kirimTambah = (e) => {
        e.preventDefault();
        formTambah.post(URL_DAFTAR, {
            preserveScroll: true,
            onSuccess: (page) => {
                const flash = page.props?.flash;
                if (flash?.galat) {
                    tampil(flash.galat, 'galat');
                    return;
                }
                tampil(flash?.sukses || 'Akun pengguna berhasil ditambahkan.', 'sukses');
                formTambah.reset();
                setTambahBuka(false);
            },
            onError: (errs) => tampil(Object.values(errs)[0] || 'Gagal menambah akun.', 'galat'),
        });
    };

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
                <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                                Master User
                            </h1>
                            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                                Manajemen Akun
                            </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500 sm:text-[13px]">
                            Kelola data, peran, dan status akun warga serta pegawai desa.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setTambahBuka(true)}
                        className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 sm:h-9 sm:w-auto"
                    >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        Tambah Akun
                    </button>
                </header>

                <UserStats statistik={statistik} />

                <section aria-label="Daftar pengguna" className="space-y-4">
                    <div className="space-y-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
                            <div>
                                <h2 className="text-[15px] font-bold tracking-tight text-slate-900">Daftar Pengguna</h2>
                                <p className="mt-0.5 text-xs text-slate-500">Cari dan tinjau akun yang terdaftar di PrajaHub.</p>
                            </div>
                            <span className="rounded-full border border-blue-200/80 bg-blue-50 px-3 py-0.5 text-[11px] font-semibold text-blue-700 tabular-nums">
                                {paginasi.total.toLocaleString('id-ID')} pengguna
                            </span>
                        </div>

                        <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                            <div className="flex w-max gap-1.5" role="group" aria-label="Saring menurut peran">
                                {TAB_PERAN.map((t) => {
                                    const on = peran === t.id;
                                    const Ikon = t.ikon;
                                    return (
                                        <button
                                            key={t.id}
                                            type="button"
                                            aria-pressed={on}
                                            onClick={() => muat({ peran: t.id })}
                                            className={`inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30 ${
                                                on ? t.aktif : 'border-slate-200 bg-slate-50/70 text-slate-600 hover:border-blue-200 hover:bg-blue-50/60 hover:text-blue-700'
                                            }`}
                                        >
                                            <Ikon className="h-3.5 w-3.5" aria-hidden="true" />
                                            {t.label}
                                            <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none tabular-nums ${on ? 'bg-white/20 text-white' : 'border border-slate-200/80 bg-white text-slate-500'}`}>{statistik[t.kunci]}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-2.5 sm:gap-3 md:grid-cols-12">
                            <div className="relative md:col-span-8">
                                <label htmlFor="cari-user" className="sr-only">Cari pengguna</label>
                                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                                <input
                                    id="cari-user"
                                    type="search"
                                    value={kata}
                                    onChange={(e) => setKata(e.target.value)}
                                    placeholder="Cari nama, email, atau NIK"
                                    autoComplete="off"
                                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-9 text-base text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-blue-500/20 sm:h-10 sm:text-sm [&::-webkit-search-cancel-button]:hidden"
                                />
                                {kata && (
                                    <button type="button" onClick={() => setKata('')} aria-label="Hapus pencarian" className="absolute right-1.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 sm:h-7 sm:w-7">
                                        <X className="h-4 w-4" aria-hidden="true" />
                                    </button>
                                )}
                            </div>
                            <FilterSelect
                                label="Saring status akun"
                                value={status}
                                onChange={(v) => muat({ status: v })}
                                options={OPSI_STATUS}
                                className="md:col-span-4"
                            />
                        </div>

                        <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                            <div className="flex w-max items-center gap-1.5" role="group" aria-label="Urutkan pengguna">
                                <span className="mr-1 text-[11px] font-semibold text-slate-400">Urutkan:</span>
                                {OPSI_URUT.map((o) => {
                                    const on = urutAktif === o.id;
                                    return (
                                        <button
                                            key={o.id}
                                            type="button"
                                            aria-pressed={on}
                                            onClick={() => muat({ urut: o.urut, arah: o.arah })}
                                            className={`h-8 whitespace-nowrap rounded-lg border px-3 text-[11px] font-semibold transition-all focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30 ${
                                                on ? 'border-blue-600 bg-blue-600 text-white shadow-2xs' : 'border-slate-200 bg-slate-50/70 text-slate-600 hover:border-blue-200 hover:bg-blue-50/60 hover:text-blue-700'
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
                        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                            <EmptyState
                                ikon={adaFilter ? SearchX : Users}
                                judul={adaFilter ? 'Pengguna tidak ditemukan' : 'Belum ada pengguna'}
                                deskripsi={adaFilter ? 'Coba kata kunci lain atau ubah filter.' : 'Akun warga dan pegawai akan muncul di sini.'}
                                aksi={adaFilter && <button type="button" onClick={reset} className={tombolReset}>Atur ulang</button>}
                            />
                        </div>
                    ) : (
                        <>
                            <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
                                {pengguna.map((u, i) => (
                                    <KartuIdentitas key={u.id} u={u} onDetail={setDipilih} jeda={i * 45} />
                                ))}
                            </ul>

                            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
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
                    {dipilih && (
                        <DetailPengguna
                            key={dipilih.id}
                            u={pengguna.find((x) => x.id === dipilih.id) ?? dipilih}
                            onNotify={(pesan, jenis = 'sukses') => tampil(pesan, jenis)}
                            onTutup={() => setDipilih(null)}
                        />
                    )}
                </Dialog>

                <Dialog open={tambahBuka} onClose={() => setTambahBuka(false)} judul="Tambah akun pengguna" lebar="max-w-lg">
                    <form onSubmit={kirimTambah} className="space-y-3.5">
                        <div className="grid gap-3.5 sm:grid-cols-2">
                            <label className="block space-y-1 sm:col-span-2">
                                <span className="text-xs font-semibold text-slate-700">Nama lengkap</span>
                                <input required value={formTambah.data.nama} onChange={(e) => formTambah.setData('nama', e.target.value)} className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-blue-500/20" />
                            </label>
                            <label className="block space-y-1">
                                <span className="text-xs font-semibold text-slate-700">NIK (16 digit)</span>
                                <input required inputMode="numeric" maxLength={16} value={formTambah.data.nik} onChange={(e) => formTambah.setData('nik', e.target.value.replace(/\D/g, ''))} className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 font-mono text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-blue-500/20" />
                            </label>
                            <div className="space-y-1">
                                <span className="block text-xs font-semibold text-slate-700">Peran</span>
                                <Select2
                                    value={formTambah.data.peran}
                                    onChange={(v) => formTambah.setData('peran', v)}
                                    options={[{ value: 'pegawai', label: 'Pegawai Desa' }, { value: 'warga', label: 'Warga' }]}
                                    triggerClassName="bg-slate-50/70"
                                />
                            </div>
                            {formTambah.data.peran === 'pegawai' && (
                                <label className="block space-y-1 sm:col-span-2">
                                    <span className="text-xs font-semibold text-slate-700">Jabatan (opsional)</span>
                                    <input value={formTambah.data.jabatan} onChange={(e) => formTambah.setData('jabatan', e.target.value)} placeholder="Contoh: Sekretaris Desa" className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-blue-500/20" />
                                </label>
                            )}
                            <label className="block space-y-1">
                                <span className="text-xs font-semibold text-slate-700">Email (opsional)</span>
                                <input type="email" value={formTambah.data.email} onChange={(e) => formTambah.setData('email', e.target.value)} className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-blue-500/20" />
                            </label>
                            <label className="block space-y-1">
                                <span className="text-xs font-semibold text-slate-700">No. HP (opsional)</span>
                                <input inputMode="tel" value={formTambah.data.no_hp} onChange={(e) => formTambah.setData('no_hp', e.target.value)} className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 font-mono text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-blue-500/20" />
                            </label>
                            <label className="block space-y-1 sm:col-span-2">
                                <span className="text-xs font-semibold text-slate-700">Password awal (min. 8 karakter)</span>
                                <input required type="password" minLength={8} value={formTambah.data.password} onChange={(e) => formTambah.setData('password', e.target.value)} className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-blue-500/20" />
                            </label>
                        </div>
                        <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
                            <button type="button" onClick={() => setTambahBuka(false)} className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50">Batal</button>
                            <button type="submit" disabled={formTambah.processing} className="inline-flex h-9 items-center justify-center rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-60">
                                {formTambah.processing ? 'Menyimpan…' : 'Simpan Akun'}
                            </button>
                        </div>
                    </form>
                </Dialog>

                <ToastStack toasts={toasts} onTutup={tutup} />
            </EmployeeLayout>
        </>
    );
}
