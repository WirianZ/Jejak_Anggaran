import { Map } from 'lucide-react';
import { Bagian } from '../jenis-surat/bagian';

const Total = ({ label, nilai }) => (
    <div className="flex items-center justify-between rounded-xl bg-surface px-4 py-3 text-sm text-body">{label}<b className="text-lg text-navy">{nilai}</b></div>
);

export default function StrukturRtRw({ dusun }) {
    return (
        <Bagian judul="Struktur RT/RW" ket="Daftar RT yang tercatat di setiap RW.">
            <div className="grid gap-3 sm:grid-cols-2"><Total label="Total RT" nilai={dusun.rt} /><Total label="Total RW" nilai={dusun.rw} /></div>
            {dusun.struktur.map((w) => (
                <div key={w.rw} className="overflow-hidden rounded-xl border border-line text-sm">
                    <div className="flex items-center gap-4 bg-surface px-4 py-2.5">
                        <b className="text-cta">RW {w.rw}</b><span className="flex-1 text-body">Ketua RW: {w.ketua}</span>
                        <span className="rounded-full bg-soft px-2 py-0.5 text-xs font-semibold text-primary-dark">{w.rt.length} RT</span>
                    </div>
                    {w.rt.map((r) => (
                        <div key={r.no} className="flex gap-4 border-t border-line px-4 py-2.5"><b className="w-14 text-navy">RT {r.no}</b><span className="text-body">Ketua RT: {r.ketua}</span></div>
                    ))}
                </div>
            ))}
            {!dusun.struktur.length && <p className="flex items-center gap-2 text-sm text-muted"><Map className="h-4 w-4" />Struktur RT/RW belum dicatat.</p>}
        </Bagian>
    );
}