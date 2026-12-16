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

    const aksen = p.status === 'selesai' ? 'border-l-emerald-500' : p.status === 'tertunda' ? 'border-l-amber-400' : 'border-l-blue-600';

    return (
        <>
            <Link href={URL_PROYEK} className="inline-flex h-9 w-fit items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30">
                <ArrowLeft className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                Kembali ke daftar proyek
            </Link>

            <section className={`rounded-2xl border border-slate-200 border-l-[3px] ${aksen} bg-white p-4 shadow-sm sm:p-5`}>
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0 space-y-2">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                            <span className="rounded-full border border-blue-200/80 bg-blue-50 px-2.5 py-0.5 text-blue-700">{p.kategori}</span>
                            <span className="text-slate-500">TA {p.tahun}</span>
                            <ProyekStatusBadge status={p.status} />
                        </div>
                        <h1 className="text-lg font-extrabold leading-snug tracking-tight text-slate-900 sm:text-xl">{p.nama}</h1>
                        <p className="flex items-start gap-1.5 text-xs text-slate-500">
                            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                            {p.lokasi} · Dusun {p.dusun}
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Link href={urlUbah(p.id)} className={tombolSekunder}>
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            Edit Proyek
                        </Link>
                        <button type="button" onClick={mulaiUbah} className={tombolSekunder}>
                            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                            Ubah Status
                        </button>
                        <button type="button" onClick={() => onHapus(p)} className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 text-xs font-semibold text-rose-700 transition-colors hover:border-rose-300 hover:bg-rose-100 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-rose-500/30 sm:h-10 sm:text-[13px]">
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Hapus
                        </button>
                    </div>
                </div>
                <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3.5">
                    <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-600">Progres pembangunan</span>
                        <span className="font-bold text-slate-900 tabular-nums">{p.progres}%</span>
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
