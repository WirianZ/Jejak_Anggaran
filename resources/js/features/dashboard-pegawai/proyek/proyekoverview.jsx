import { CalendarCheck, CalendarDays, Layers, MapPin, Wallet } from 'lucide-react';
import ProyekStatusBadge, { ProgressBar } from './proyekstatus';
import { hariIni, tanggalIndo } from './proyekformat';

const selisihHari = (a, b) => Math.round((new Date(`${b}T00:00:00`) - new Date(`${a}T00:00:00`)) / 86400000);

function Baris({ ikon: Ikon, label, children }) {
    return (
        <div className="flex items-start gap-3 py-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-blue-100 bg-blue-50 text-blue-600">
                <Ikon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
                <dt className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">{label}</dt>
                <dd className="mt-0.5 text-xs font-semibold text-slate-900 sm:text-[13px]">{children}</dd>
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
        <div className="grid gap-4 sm:gap-5 lg:grid-cols-5">
            <div className="space-y-4 sm:space-y-5 lg:col-span-3">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <img src={p.foto} alt={`Foto utama proyek ${p.nama}`} className="aspect-[16/9] w-full object-cover" />
                </div>
                <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                    <h2 className="border-b border-slate-100 pb-3 text-[15px] font-bold tracking-tight text-slate-900">Deskripsi proyek</h2>
                    <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-[13.5px]">{p.deskripsi}</p>
                </section>
            </div>

            <div className="space-y-4 sm:space-y-5 lg:col-span-2">
                <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                    <h2 className="border-b border-slate-100 pb-3 text-[15px] font-bold tracking-tight text-slate-900">Informasi proyek</h2>
                    <dl className="mt-1 divide-y divide-slate-100">
                        <Baris ikon={MapPin} label="Lokasi">{p.lokasi}<span className="block text-xs font-normal text-slate-500">Dusun {p.dusun}</span></Baris>
                        <Baris ikon={Layers} label="Kategori">{p.kategori}</Baris>
                        <Baris ikon={Wallet} label="Tahun anggaran & sumber dana">TA {p.tahun}<span className="block text-xs font-normal text-slate-500">{p.sumberDana}</span></Baris>
                        <Baris ikon={CalendarDays} label="Tanggal mulai">{tanggalIndo(p.mulai)}</Baris>
                        <Baris ikon={CalendarCheck} label="Target penyelesaian">
                            {tanggalIndo(p.target)}
                            <span className={`block text-xs font-semibold ${terlambat ? 'text-rose-600' : 'text-slate-500'}`}>{tenggat}</span>
                        </Baris>
                    </dl>
                </section>

                <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="text-[15px] font-bold tracking-tight text-slate-900">Status pelaksanaan</h2>
                        <ProyekStatusBadge status={p.status} />
                    </div>
                    <div className="mt-4 space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-500">Progres fisik</span>
                            <span className="font-bold text-slate-900 tabular-nums">{p.progres}%</span>
                        </div>
                        <ProgressBar nilai={p.progres} status={p.status} tinggi="h-2.5" />
                    </div>
                </section>
            </div>
        </div>
    );
}
