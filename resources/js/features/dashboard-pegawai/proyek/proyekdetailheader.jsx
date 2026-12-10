import { useState } from 'react';
import { Link } from '@inertiajs/react';
import { ArrowLeft, MapPin, Pencil, RefreshCw, Trash2 } from 'lucide-react';
import Dialog from '../../../components/ui/dialog';
import { tombolSekunder, tombolUtama } from '../pengaduan/formkolom';
import ProyekStatusBadge, { ProgressBar, STATUS_PROYEK, URUTAN_STATUS_PROYEK } from './proyekstatus';
import { URL_PROYEK, urlUbah } from './proyekurl';

// Kepala halaman detail: judul, status, progres ringkas, dan aksi (ubah, ubah status, hapus).
// Perubahan status memakai dialog konfirmasi karena langsung tercatat di Riwayat.
export default function ProyekDetailHeader({ proyek: p, onUbahStatus, onHapus }) {
    const [buka, setBuka] = useState(false);
    const [pilih, setPilih] = useState('');

    const mulaiUbah = () => {
        setPilih('');
        setBuka(true);
    };
    const simpan = () => {
        onUbahStatus(pilih);
        setBuka(false);
    };
    const efek = pilih === 'selesai' ? 'Progres otomatis menjadi 100%.' : pilih === 'belum_dimulai' ? 'Progres otomatis menjadi 0%.' : null;

    return (
        <>
            <Link href={URL_PROYEK} className="inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-cta hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Kembali ke daftar proyek
            </Link>

            <section className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0 space-y-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                            <span className="rounded-full bg-soft px-2.5 py-1 text-cta">{p.kategori}</span>
                            <span className="text-muted">TA {p.tahun}</span>
                            <ProyekStatusBadge status={p.status} />
                        </div>
                        <h1 className="text-xl font-bold leading-snug tracking-[-0.01em] text-navy sm:text-2xl">{p.nama}</h1>
                        <p className="flex items-start gap-1.5 text-sm text-muted">
                            <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                            {p.lokasi} · Dusun {p.dusun}
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Link href={urlUbah(p.id)} className={tombolSekunder}>
                            <Pencil className="h-4 w-4" aria-hidden="true" />
                            Edit Proyek
                        </Link>
                        <button type="button" onClick={mulaiUbah} className={tombolSekunder}>
                            <RefreshCw className="h-4 w-4" aria-hidden="true" />
                            Ubah Status
                        </button>
                        <button type="button" onClick={() => onHapus(p)} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-edge bg-white px-4 text-sm font-semibold text-alert transition-colors hover:border-alert hover:bg-[#FEF2F2] focus:outline-none focus-visible:ring-[3px] focus-visible:ring-alert/40">
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                            Hapus
                        </button>
                    </div>
                </div>
                <div className="mt-5 space-y-1.5">
                    <div className="flex items-center justify-between text-[13px]">
                        <span className="font-semibold text-navy">Progres pembangunan</span>
                        <span className="font-bold text-navy">{p.progres}%</span>
                    </div>
                    <ProgressBar nilai={p.progres} status={p.status} tinggi="h-2.5" />
                </div>
            </section>

            <Dialog open={buka} onClose={() => setBuka(false)} judul="Ubah status proyek" lebar="max-w-md">
                <fieldset>
                    <legend className="text-sm text-body">Status saat ini: <ProyekStatusBadge status={p.status} /></legend>
                    <div className="mt-4 space-y-2">
                        {URUTAN_STATUS_PROYEK.filter((s) => s !== p.status).map((s) => (
                            <label key={s} className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 transition-colors focus-within:ring-[3px] focus-within:ring-primary/40 ${pilih === s ? 'border-cta bg-soft' : 'border-edge hover:border-primary'}`}>
                                <input type="radio" name="status-baru" value={s} checked={pilih === s} onChange={() => setPilih(s)} className="h-4 w-4 accent-[#2563EB]" />
                                <span className="text-sm font-semibold text-navy">{STATUS_PROYEK[s].label}</span>
                            </label>
                        ))}
                    </div>
                </fieldset>
                {pilih && (
                    <p className="mt-4 rounded-xl bg-surface p-3.5 text-[13px] leading-relaxed text-body">
                        Status akan berubah dari <strong className="text-navy">{STATUS_PROYEK[p.status].label}</strong> menjadi <strong className="text-navy">{STATUS_PROYEK[pilih].label}</strong>. {efek} Perubahan dicatat di tab Riwayat.
                    </p>
                )}
                <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                    <button type="button" onClick={() => setBuka(false)} className={tombolSekunder}>Batal</button>
                    <button type="button" onClick={simpan} disabled={!pilih} className={tombolUtama}>Ubah Status</button>
                </div>
            </Dialog>
        </>
    );
}
