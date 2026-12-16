import { nadaUntuk, namaPendek } from './nada';

// Pita proporsi: seberapa besar tiap jenis surat dalam seluruh pengajuan.
// Menyorot satu jenis di legenda akan menyorot map-nya di bawah (state `sorot` dipegang halaman).
export default function Komposisi({ jenis, sorot, onSorot }) {
    const total = jenis.reduce((a, j) => a + (j.jumlah || 0), 0);
    const aktif = jenis.filter((j) => j.aktif).length;
    const urut = jenis.filter((j) => j.jumlah > 0).sort((a, b) => b.jumlah - a.jumlah);

    return (
        <section aria-label="Komposisi pengajuan per jenis surat" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <h2 className="text-[15px] font-bold tracking-tight text-slate-900">Yang paling sering diajukan</h2>
            <p className="mt-0.5 text-xs text-slate-500">
                {total} pengajuan di {jenis.length} jenis surat, {aktif} di antaranya aktif.
            </p>

            {total === 0 ? (
                <p className="mt-3 rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs text-slate-500">
                    Belum ada pengajuan masuk. Pita ini terisi setelah warga mulai mengajukan surat.
                </p>
            ) : (
                <>
                    <div aria-hidden="true" className="mt-3.5 flex h-2.5 gap-0.5 overflow-hidden rounded-full bg-slate-100">
                        {urut.map((j, i) => (
                            <span
                                key={j.id}
                                style={{ flexGrow: j.jumlah, '--d': `${i * 90}ms` }}
                                className={`bar-tumbuh h-full min-w-1.5 basis-0 transition-opacity ${nadaUntuk(j.id, j.aktif).bar} ${sorot && sorot !== j.id ? 'opacity-30' : ''}`}
                            />
                        ))}
                    </div>
                    <ul className="mt-2.5 flex flex-wrap gap-1">
                        {urut.map((j) => (
                            <li key={j.id}>
                                <button
                                    type="button"
                                    onMouseEnter={() => onSorot(j.id)}
                                    onMouseLeave={() => onSorot(null)}
                                    onFocus={() => onSorot(j.id)}
                                    onBlur={() => onSorot(null)}
                                    className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs text-slate-600 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30"
                                >
                                    <span className={`h-2 w-2 rounded-full ${nadaUntuk(j.id, j.aktif).bar}`} />
                                    <span className="font-semibold text-slate-800">{namaPendek(j.nama_surat)}</span>
                                    <span className="tabular-nums">{j.jumlah}</span>
                                    <span className="tabular-nums text-slate-400">{Math.round((j.jumlah / total) * 100)}%</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </>
            )}
        </section>
    );
}
