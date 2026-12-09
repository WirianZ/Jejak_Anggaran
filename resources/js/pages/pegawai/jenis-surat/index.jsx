import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { FileText, Inbox, Plus, SearchX, Trash2 } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import SearchInput from '../../../components/ui/searchinput';
import FilterSelect from '../../../components/ui/filterselect';
import EmptyState from '../../../components/ui/emptystate';
import SuratStatusBadge from '../../../features/dashboard-pegawai/shared/suratstatus';
import { tanggalIndo } from '../../../features/dashboard-pegawai/shared/format';
import { URL_JENIS, kartu, biru, putih, Lencana, Pesan } from '../../../features/dashboard-pegawai/jenis-surat/bagian';

const grid = 'grid gap-4 sm:grid-cols-2 xl:grid-cols-3';
const ikon = 'grid h-10 w-10 place-items-center rounded-xl bg-soft text-primary-dark';
const KUNCI_TAB = 'tab-master-jenis-surat';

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
    const daftarTab = [
        { id: 'pesanan', label: 'Pesanan Warga', jumlah: pesanan.length },
        { id: 'jenis', label: 'Jenis Surat', jumlah: jenis.length },
    ];

    return (
        <EmployeeLayout aktif="master-jenis-surat" judul="Master Jenis Surat">
            <Head title="Master Jenis Surat" />
            <Pesan />
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-navy">Manajemen Jenis Surat</h1>
                    <p className="mt-1 text-sm text-muted">Proses pesanan surat warga dan kelola layanan surat desa.</p>
                </div>
                {tab === 'jenis' && (
                    <Link href={`${URL_JENIS}/tambah`} className={biru}><Plus className="h-4 w-4" />Tambah Jenis Surat</Link>
                )}
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Pilih tampilan">
                {daftarTab.map((t) => {
                    const on = tab === t.id;
                    return (
                        <button
                            key={t.id}
                            type="button"
                            aria-pressed={on}
                            onClick={() => pilihTab(t.id)}
                            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${on ? 'border-cta bg-cta text-white' : 'border-edge bg-white text-navy hover:border-primary'}`}
                        >
                            {t.label}
                            <span className={`rounded-full px-1.5 text-[11px] ${on ? 'bg-white/20' : 'bg-surface text-muted'}`}>{t.jumlah}</span>
                        </button>
                    );
                })}
            </div>

            {tab === 'pesanan' ? (
                <section aria-label="Pesanan dari warga">
                    {pesanan.length === 0 ? <div className={kartu}><EmptyState ikon={Inbox} judul="Tidak ada pesanan yang menunggu" /></div> : (
                        <div className={grid}>
                            {pesanan.map((p) => (
                                <article key={p.id} className={`${kartu} flex flex-col gap-3`}>
                                    <div className="flex items-start justify-between gap-2">
                                        <span className={ikon}><Inbox className="h-5 w-5" /></span>
                                        <SuratStatusBadge status={p.status} />
                                    </div>
                                    <div className="flex-1">
                                        <h2 className="font-bold text-navy">{p.jenis}</h2>
                                        <p className="text-sm text-body">{p.pemohon}</p>
                                        <p className="text-xs text-muted">{p.nomor} · {tanggalIndo(p.tanggal)}</p>
                                    </div>
                                    <Link href={`/dashboard/pegawai/manajemen-surat/${p.id}`} className={biru}>Proses pesanan</Link>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            ) : (
                <section aria-label="Daftar jenis surat" className="space-y-4">
                    <div className={`${kartu} flex items-center gap-4`}>
                        <span className={ikon}><FileText className="h-5 w-5" /></span>
                        <p className="text-sm text-muted">
                            <b className="block text-2xl text-navy">{String(jenis.length).padStart(2, '0')}</b>
                            Total jenis surat
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                        <SearchInput value={cari} onChange={setCari} placeholder="Cari jenis surat…" className="flex-1" />
                        <FilterSelect label="Saring status" value={status} onChange={setStatus} className="sm:w-44" options={[{ value: 'semua', label: 'Semua status' }, { value: 'aktif', label: 'Aktif' }, { value: 'nonaktif', label: 'Nonaktif' }]} />
                    </div>


                    {tampil.length === 0 && <EmptyState ikon={SearchX} judul="Jenis surat tidak ditemukan" />}
                    <div className={grid}>
                        {tampil.map((j) => (
                            <article key={j.id} className={`${kartu} flex flex-col gap-3`}>
                                <div className="flex items-start justify-between">
                                    <span className={ikon}><FileText className="h-5 w-5" /></span>
                                    <Lencana aktif={j.aktif} />
                                </div>
                                <div className="flex-1">
                                    <h2 className="font-bold text-navy">{j.nama_surat}</h2>
                                    <p className="mt-1 line-clamp-2 text-[13px] text-muted">{j.deskripsi || 'Belum ada deskripsi.'}</p>
                                </div>
                                <p className="text-xs font-semibold text-body">{j.jumlah} pengajuan</p>
                                <div className="flex gap-2 border-t border-line pt-3">
                                    <Link href={`${URL_JENIS}/${j.id}`} className={`${putih} flex-1`}>Detail</Link>
                                    <Link href={`${URL_JENIS}/${j.id}/edit`} className={`${putih} flex-1`}>Edit</Link>
                                    <button type="button" onClick={() => hapus(j)} aria-label={`Hapus ${j.nama_surat}`} className={`${putih} text-alert`}><Trash2 className="h-4 w-4" /></button>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            )}
        </EmployeeLayout>
    );
}