import { Map } from 'lucide-react';

const Total = ({ label, nilai }) => (
    <div className="flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50/60 px-3.5 py-2.5 text-xs font-semibold text-slate-600">
        <span>{label}</span>
        <b className="text-lg font-extrabold text-blue-700 tabular-nums">{nilai}</b>
    </div>
);

// Susunan RW dan RT sebagai pohon: RW di atas, RT menggantung di jalur vertikalnya.
export default function StrukturRtRw({ dusun }) {
    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <header className="border-b border-slate-100 pb-3">
                <h2 className="text-[15px] font-bold tracking-tight text-slate-900">Struktur RT/RW</h2>
                <p className="mt-0.5 text-xs text-slate-500">Daftar RT yang tercatat di setiap RW.</p>
            </header>

            <div className="mt-4 space-y-3.5">
                <div className="grid grid-cols-2 gap-3">
                    <Total label="Total RT" nilai={dusun.rt} />
                    <Total label="Total RW" nilai={dusun.rw} />
                </div>

                {dusun.struktur.map((w) => (
                    <div key={w.rw} className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-3.5 text-xs">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                            <b className="rounded-lg bg-blue-600 px-2 py-0.5 text-[11px] font-bold tracking-wide text-white tabular-nums">
                                RW {w.rw}
                            </b>
                            <span className="flex-1 text-slate-500">
                                Ketua RW: <span className="font-semibold text-slate-900">{w.ketua}</span>
                            </span>
                            <span className="rounded-full border border-blue-200/80 bg-blue-50 px-2 py-0.5 text-[10.5px] font-semibold text-blue-700 tabular-nums">
                                {w.rt.length} RT
                            </span>
                        </div>

                        <ul className="ml-3 mt-3 space-y-2 border-l-2 border-blue-100 pl-4">
                            {w.rt.map((r) => (
                                <li key={r.no} className="relative flex flex-wrap gap-x-3 gap-y-0.5">
                                    <span className="absolute -left-[1.3rem] top-2 h-0.5 w-3 bg-blue-100" aria-hidden="true" />
                                    <b className="w-14 font-bold text-slate-900 tabular-nums">RT {r.no}</b>
                                    <span className="text-slate-600">Ketua RT: {r.ketua}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}

                {!dusun.struktur.length && (
                    <p className="flex items-center gap-2 text-xs text-slate-400">
                        <Map className="h-4 w-4" aria-hidden="true" />
                        Struktur RT/RW belum dicatat.
                    </p>
                )}
            </div>
        </section>
    );
}
