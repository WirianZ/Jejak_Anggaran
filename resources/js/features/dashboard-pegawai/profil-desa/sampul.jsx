import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import { PolaKawung } from './kawung';
import Gapura from './gapura';

const Kontak = ({ ikon: Ikon, teks }) => (
    <span className="inline-flex max-w-full items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90 ring-1 ring-white/15">
        <Ikon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /><span className="truncate">{teks || '-'}</span>
    </span>
);

// Sampul ini membaca data form, jadi berubah langsung saat mode edit.
// Hiasan: motif kawung samar, gapura candi bentar di kanan, dan garis emas di bawah.
export default function Sampul({ data }) {
    return (
        <section aria-label="Identitas desa" className="relative overflow-hidden rounded-3xl bg-navy p-6 text-white shadow-sm sm:p-8">
            <PolaKawung className="pointer-events-none absolute inset-0 h-full w-full text-white opacity-[0.07]" />
            <Gapura className="pointer-events-none absolute bottom-0 right-6 hidden h-44 w-auto text-white md:block" />
            <span className="absolute inset-x-0 bottom-0 h-1 bg-[#D4A24C]" aria-hidden="true" />

            <div className="relative md:pr-60">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5D58A]">Kode desa {data.kode || '-'}</p>
                <h2 className="mt-1.5 text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl">{data.nama || 'Nama desa'}</h2>
                <p className="mt-1 text-sm text-white/80">Kec. {data.kecamatan || '-'} · Kab. {data.kabupaten || '-'} · {data.provinsi || '-'} {data.kode_pos}</p>

                <div className="mt-5 inline-flex items-center gap-3.5 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/15">
                    <span className="h-10 w-1 rounded-full bg-[#D4A24C]" aria-hidden="true" />
                    <div>
                        <p className="text-xs text-white/70">{data.jabatan || 'Kepala Desa'}</p>
                        <p className="font-bold">{data.kepala_nama || '-'}</p>
                        <p className="text-xs text-white/70">Masa jabatan {data.masa_jabatan || '-'}</p>
                    </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                    <Kontak ikon={MapPin} teks={data.alamat} />
                    <Kontak ikon={Phone} teks={data.telepon} />
                    <Kontak ikon={Mail} teks={data.email} />
                    <Kontak ikon={Globe} teks={data.website} />
                </div>
            </div>
        </section>
    );
}
