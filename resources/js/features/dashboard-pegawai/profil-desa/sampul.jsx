import { Globe, Landmark, Mail, MapPin, Phone } from 'lucide-react';

const Kontak = ({ ikon: Ikon, teks }) => (
    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90 ring-1 ring-white/15">
        <Ikon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /><span className="truncate">{teks || '-'}</span>
    </span>
);

// Sampul ini membaca data form, jadi berubah langsung saat mode edit.
export default function Sampul({ data }) {
    return (
        <section aria-label="Identitas desa" className="relative overflow-hidden rounded-2xl bg-navy p-6 text-white shadow-sm sm:p-8">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
            <div className="relative flex flex-wrap items-center gap-5">
                <span className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/20"><Landmark className="h-9 w-9" aria-hidden="true" /></span>
                <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-white/70">Kode desa {data.kode || '-'}</p>
                    <h2 className="text-3xl font-bold tracking-[-0.02em]">{data.nama || 'Nama desa'}</h2>
                    <p className="text-sm text-white/80">Kec. {data.kecamatan || '-'} · Kab. {data.kabupaten || '-'} · {data.provinsi || '-'} {data.kode_pos}</p>
                </div>
                <div className="rounded-xl bg-white/10 px-4 py-3 ring-1 ring-white/15">
                    <p className="text-xs text-white/70">{data.jabatan || 'Kepala Desa'}</p>
                    <p className="font-bold">{data.kepala_nama || '-'}</p>
                    <p className="text-xs text-white/70">Masa jabatan {data.masa_jabatan || '-'}</p>
                </div>
            </div>
            <div className="relative mt-5 flex flex-wrap gap-2">
                <Kontak ikon={MapPin} teks={data.alamat} />
                <Kontak ikon={Phone} teks={data.telepon} />
                <Kontak ikon={Mail} teks={data.email} />
                <Kontak ikon={Globe} teks={data.website} />
            </div>
        </section>
    );
}