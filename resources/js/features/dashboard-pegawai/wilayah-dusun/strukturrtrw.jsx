import { Map } from 'lucide-react';
import { Bagian } from '../jenis-surat/bagian';

const Total = ({ label, nilai }) => (
    <div className="flex items-center justify-between rounded-xl bg-[#ECF6F3] px-4 py-3 text-sm text-body ring-1 ring-[#CFE8E1]">{label}<b className="text-lg text-navy">{nilai}</b></div>
);

// Susunan RW dan RT sebagai pohon: RW di atas, RT menggantung di jalur vertikalnya.
export default function StrukturRtRw({ dusun }) {
    return (
        <Bagian judul="Struktur RT/RW" ket="Daftar RT yang tercatat di setiap RW.">
            <div className="grid gap-3 sm:grid-cols-2"><Total label="Total RT" nilai={dusun.rt} /><Total label="Total RW" nilai={dusun.rw} /></div>
            {dusun.struktur.map((w) => (
                <div key={w.rw} className="rounded-xl border border-line p-4 text-sm">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                        <b className="rounded-md bg-[#0F766E] px-2 py-0.5 text-xs tracking-wide text-white">RW {w.rw}</b>
                        <span className="flex-1 text-body">Ketua RW: <span className="font-semibold text-navy">{w.ketua}</span></span>
                        <span className="rounded-full bg-[#E1F4F0] px-2 py-0.5 text-xs font-semibold text-[#0F766E]">{w.rt.length} RT</span>
                    </div>
                    <ul className="ml-3 mt-3 space-y-2 border-l-2 border-[#CFE8E1] pl-4">
                        {w.rt.map((r) => (
                            <li key={r.no} className="relative flex gap-4">
                                <span className="absolute -left-[1.3rem] top-2 h-0.5 w-3 bg-[#CFE8E1]" aria-hidden="true" />
                                <b className="w-14 text-navy">RT {r.no}</b><span className="text-body">Ketua RT: {r.ketua}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
            {!dusun.struktur.length && <p className="flex items-center gap-2 text-sm text-muted"><Map className="h-4 w-4" />Struktur RT/RW belum dicatat.</p>}
        </Bagian>
    );
}
