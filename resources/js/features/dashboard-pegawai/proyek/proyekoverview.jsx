import { CalendarDays, CalendarCheck, Layers, MapPin, Wallet } from 'lucide-react';
import ProyekStatusBadge, { ProgressBar } from './proyekstatus';
import { hariIni, tanggalIndo } from './proyekformat';

const selisihHari = (a, b) => Math.round((new Date(`${b}T00:00:00`) - new Date(`${a}T00:00:00`)) / 86400000);

function Baris({ ikon: Ikon, label, children }) {
    return (
        <div className="flex items-start gap-3 py-3">
            <Ikon className="mt-0.5 h-4 w-4 shrink-0 text-cta" aria-hidden="true" />
            <div className="min-w-0">
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</dt>
                <dd className="mt-0.5 text-sm font-medium text-navy">{children}</dd>
            </div>
        </div>
    );
}

// Tab Overview: foto, deskripsi lengkap, dan informasi pelaksanaan.
export default function ProyekOverview({ proyek: p }) {
    const sisa = selisihHari(hariIni(), p.target);
    const tenggat =
        p.status === 'selesai' ? 'Proyek telah selesai' : sisa < 0 ? `Terlambat ${Math.abs(sisa)} hari dari target` : sisa === 0 ? 'Target jatuh tempo hari ini' : `${sisa} hari lagi menuju target`;
    const terlambat = p.status !== 'selesai' && sisa < 0;

    return (
        <div className="grid gap-5 lg:grid-cols-5">
            <div className="space-y-5 lg:col-span-3">
                <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
                    <img src={p.foto} alt={`Foto utama proyek ${p.nama}`} className="aspect-[16/9] w-full object-cover" />
                </div>
                <section className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
                    <h2 className="text-base font-bold text-navy">Deskripsi proyek</h2>
                    <p className="mt-2 text-sm leading-relaxed text-body">{p.deskripsi}</p>
                </section>
            </div>

            <div className="space-y-5 lg:col-span-2">
                <section className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
                    <h2 className="text-base font-bold text-navy">Informasi proyek</h2>
                    <dl className="mt-1 divide-y divide-line">
                        <Baris ikon={MapPin} label="Lokasi">{p.lokasi}<span className="block text-[13px] font-normal text-muted">Dusun {p.dusun}</span></Baris>
                        <Baris ikon={Layers} label="Kategori">{p.kategori}</Baris>
                        <Baris ikon={Wallet} label="Tahun anggaran dan sumber dana">TA {p.tahun}<span className="block text-[13px] font-normal text-muted">{p.sumberDana}</span></Baris>
                        <Baris ikon={CalendarDays} label="Tanggal mulai">{tanggalIndo(p.mulai)}</Baris>
                        <Baris ikon={CalendarCheck} label="Target penyelesaian">
                            {tanggalIndo(p.target)}
                            <span className={`block text-[13px] font-semibold ${terlambat ? 'text-alert' : 'text-muted'}`}>{tenggat}</span>
                        </Baris>
                    </dl>
                </section>

                <section className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-base font-bold text-navy">Status pelaksanaan</h2>
                        <ProyekStatusBadge status={p.status} />
                    </div>
                    <div className="mt-4 space-y-1.5">
                        <div className="flex items-center justify-between text-[13px]">
                            <span className="text-muted">Progres fisik</span>
                            <span className="font-bold text-navy">{p.progres}%</span>
                        </div>
                        <ProgressBar nilai={p.progres} status={p.status} tinggi="h-3" />
                    </div>
                </section>
            </div>
        </div>
    );
}
