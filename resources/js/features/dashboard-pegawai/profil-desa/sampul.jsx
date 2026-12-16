import { Globe, Landmark, Mail, MapPin, Phone } from 'lucide-react';

const Kontak = ({ ikon: Ikon, teks }) => (
    <span className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50/80 px-2.5 py-1 text-[11px] font-medium text-slate-600">
        <Ikon className="h-3 w-3 shrink-0 text-blue-600" aria-hidden="true" />
        <span className="truncate">{teks || '-'}</span>
    </span>
);

// Sampul membaca data form, jadi berubah langsung saat mode edit.
export default function Sampul({ data }) {
    return (
        <section aria-label="Identitas desa" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-6">
                <div className="flex min-w-0 items-start gap-3.5 sm:items-center">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-600 text-white shadow-sm sm:h-14 sm:w-14" aria-hidden="true">
                        <Landmark className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                            <h2 className="truncate text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                                {data.nama || 'Nama desa'}
                            </h2>
                            <span className="inline-flex items-center rounded-full border border-blue-200/80 bg-blue-50 px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-blue-700">
                                Kode {data.kode || '-'}
                            </span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Kec. {data.kecamatan || '-'} · Kab. {data.kabupaten || '-'} · {data.provinsi || '-'} {data.kode_pos}
                        </p>
                    </div>
                </div>

                <div className="flex shrink-0 items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5">
                    <span className="h-9 w-1 shrink-0 rounded-full bg-blue-600" aria-hidden="true" />
                    <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{data.jabatan || 'Kepala Desa'}</p>
                        <p className="truncate text-[13px] font-bold text-slate-900">{data.kepala_nama || '-'}</p>
                        <p className="text-[11px] text-slate-500">Masa jabatan {data.masa_jabatan || '-'}</p>
                    </div>
                </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3.5">
                <Kontak ikon={MapPin} teks={data.alamat} />
                <Kontak ikon={Phone} teks={data.telepon} />
                <Kontak ikon={Mail} teks={data.email} />
                <Kontak ikon={Globe} teks={data.website} />
            </div>
        </section>
    );
}
