import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { FolderOpen, Inbox, Plus, SearchX, Ticket } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import SearchInput from '../../../components/ui/searchinput';
import FilterSelect from '../../../components/ui/filterselect';
import EmptyState from '../../../components/ui/emptystate';
import { URL_JENIS, biru, Pesan } from '../../../features/dashboard-pegawai/jenis-surat/bagian';
import LatarArsip from '../../../features/dashboard-pegawai/jenis-surat/latar';
import Komposisi from '../../../features/dashboard-pegawai/jenis-surat/komposisi';
import MapSurat from '../../../features/dashboard-pegawai/jenis-surat/map';
import Karcis from '../../../features/dashboard-pegawai/jenis-surat/karcis';

const KUNCI_TAB = 'tab-master-jenis-surat';
const panel = 'rounded-2xl border border-white bg-white/80 shadow-sm backdrop-blur';

// Saringan antrean, dinamai menurut pekerjaan pegawai pada tiap tahap.
const TAHAP_ANTREAN = [
    ['semua', 'Semua'],
    ['diajukan', 'Perlu diverifikasi'],
    ['diverifikasi', 'Perlu dibuatkan surat'],
    ['ttd', 'Menunggu tanda tangan'],
];

export default function MasterJenisSurat({ jenis, pesanan }) {
    const [tab, setTab] = useState(() => {
        try {
            return sessionStorage.getItem(KUNCI_TAB) || 'pesanan';
        } catch {
            return 'pesanan';
        }
    });
    const [cari, setCari] = useState('');
    const [status, setStatus] = useState('semua');
    const [tahap, setTahap] = useState('semua');
    const [sorot, setSorot] = useState(null);

    const pilihTab = (id) => {
        setTab(id);
        try {
            sessionStorage.setItem(KUNCI_TAB, id);
        } catch {
            /* abaikan */
        }
    };

    const tampil = jenis.filter((j) => j.nama_surat.toLowerCase().includes(cari.toLowerCase()) && (status === 'semua' || j.aktif === (status === 'aktif')));
    const hapus = (j) => window.confirm(`Hapus ${j.nama_surat}?`) && router.delete(`${URL_JENIS}/${j.id}`, { preserveScroll: true });

    // Jenis yang paling banyak diajukan tampil besar, asal daftarnya cukup panjang untuk dibandingkan.
    const teratas = tampil.length >= 4 ? tampil.reduce((a, b) => (b.jumlah > a.jumlah ? b : a)) : null;
    const unggulan = teratas && teratas.jumlah > 0 ? teratas : null;
    const totalPengajuan = jenis.reduce((a, j) => a + (j.jumlah || 0), 0);
    const urutan = unggulan ? [unggulan, ...tampil.filter((j) => j.id !== unggulan.id)] : tampil;

    // Posisi antrean tetap (terlama = 1) walau daftar sedang disaring.
    const posisi = new Map(pesanan.map((p, i) => [p.id, i + 1]));
    const hitung = (k) => (k === 'semua' ? pesanan.length : pesanan.filter((p) => p.status === k).length);
    const antrean = tahap === 'semua' ? pesanan : pesanan.filter((p) => p.status === tahap);

    const daftarTab = [
        { id: 'pesanan', label: 'Pesanan Warga', jumlah: pesanan.length, ikon: Inbox },
        { id: 'jenis', label: 'Jenis Surat', jumlah: jenis.length, ikon: FolderOpen },
    ];

    return (
        <EmployeeLayout aktif="master-jenis-surat" judul="Master Jenis Surat" latar={<LatarArsip />}>
            <Head title="Master Jenis Surat" />
            <Pesan />
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-extrabold tracking-[-0.01em] text-navy">Manajemen Jenis Surat</h1>
                    <p className="mt-1 text-sm text-slate-600">Proses pesanan surat warga dan kelola layanan surat desa.</p>
                </div>
                {tab === 'jenis' && (
                    <Link href={`${URL_JENIS}/tambah`} className={biru}><Plus className="h-4 w-4" aria-hidden="true" />Tambah Jenis Surat</Link>
                )}
            </div>

            <div className="inline-flex gap-1 rounded-2xl border border-white bg-white/80 p-1 shadow-sm backdrop-blur" role="group" aria-label="Pilih tampilan">
                {daftarTab.map((t) => {
                    const on = tab === t.id;
                    const Ikon = t.ikon;
                    return (
                        <button
                            key={t.id}
                            type="button"
                            aria-pressed={on}
                            onClick={() => pilihTab(t.id)}
                            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-[13px] font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${on ? 'bg-navy text-white' : 'text-slate-600 hover:bg-white hover:text-navy'}`}
                        >
                            <Ikon className="h-4 w-4" aria-hidden="true" />
                            {t.label}
                            <span className={`rounded-full px-1.5 text-[11px] tabular-nums ${on ? 'bg-white/20' : t.id === 'pesanan' && t.jumlah > 0 ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-500'}`}>{t.jumlah}</span>
                        </button>
                    );
                })}
            </div>

            {tab === 'pesanan' ? (
                <section aria-label="Antrean pesanan dari warga" className="space-y-4">
                    <div className="flex flex-wrap gap-2" role="group" aria-label="Saring menurut tahap">
                        {TAHAP_ANTREAN.map(([k, label]) => {
                            const on = tahap === k;
                            return (
                                <button
                                    key={k}
                                    type="button"
                                    aria-pressed={on}
                                    onClick={() => setTahap(k)}
                                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${on ? 'border-navy bg-navy text-white' : 'border-slate-300 bg-white/80 text-slate-700 hover:border-primary hover:bg-white'}`}
                                >
                                    {label}
                                    <span className={`tabular-nums ${on ? 'text-white/70' : 'text-slate-400'}`}>{hitung(k)}</span>
                                </button>
                            );
                        })}
                    </div>

                    {antrean.length === 0 ? (
                        <div className={panel}>
                            <EmptyState
                                ikon={Ticket}
                                judul={pesanan.length === 0 ? 'Tidak ada pesanan yang menunggu' : 'Tidak ada pesanan pada tahap ini'}
                                deskripsi={pesanan.length === 0 ? 'Pesanan baru dari warga akan muncul di sini, yang paling lama menunggu di urutan pertama.' : 'Pilih tahap lain untuk melihat pesanan yang tersisa.'}
                            />
                        </div>
                    ) : (
                        <ol className="grid gap-4 lg:grid-cols-2">
                            {antrean.map((p, i) => (
                                <Karcis key={p.id} p={p} posisi={posisi.get(p.id)} utama={tahap === 'semua' && i === 0} />
                            ))}
                        </ol>
                    )}
                </section>
            ) : (
                <section aria-label="Daftar jenis surat" className="space-y-5">
                    <Komposisi jenis={jenis} sorot={sorot} onSorot={setSorot} />

                    <div className="flex flex-col gap-3 sm:flex-row">
                        <SearchInput value={cari} onChange={setCari} placeholder="Cari jenis surat…" className="flex-1" />
                        <FilterSelect label="Saring status" value={status} onChange={setStatus} className="sm:w-44" options={[{ value: 'semua', label: 'Semua status' }, { value: 'aktif', label: 'Aktif' }, { value: 'nonaktif', label: 'Nonaktif' }]} />
                    </div>

                    {tampil.length === 0 ? (
                        <div className={panel}><EmptyState ikon={SearchX} judul="Jenis surat tidak ditemukan" deskripsi="Coba kata kunci lain atau ubah saringan status." /></div>
                    ) : (
                        <div className="grid grid-flow-dense gap-x-5 gap-y-6 sm:grid-cols-2 xl:grid-cols-3">
                            {urutan.map((j) => (
                                <MapSurat
                                    key={j.id}
                                    j={j}
                                    persen={totalPengajuan ? Math.round((j.jumlah / totalPengajuan) * 100) : 0}
                                    unggulan={unggulan?.id === j.id}
                                    redup={sorot !== null && sorot !== j.id}
                                    disorot={sorot === j.id}
                                    onSorot={setSorot}
                                    onHapus={hapus}
                                />
                            ))}
                        </div>
                    )}
                </section>
            )}
        </EmployeeLayout>
    );
}
