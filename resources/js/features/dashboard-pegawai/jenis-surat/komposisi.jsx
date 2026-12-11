import { nadaUntuk, namaPendek } from './nada';

// Pita proporsi: seberapa besar tiap jenis surat dalam seluruh pengajuan.
// Menyorot satu jenis di legenda akan menyorot map-nya di bawah (state `sorot` dipegang halaman).
export default function Komposisi({ jenis, sorot, onSorot }) {
    const total = jenis.reduce((a, j) => a + (j.jumlah || 0), 0);
    const aktif = jenis.filter((j) => j.aktif).length;
    const urut = jenis.filter((j) => j.jumlah > 0).sort((a, b) => b.jumlah - a.jumlah);

    return (
        <section aria-label="Komposisi pengajuan per jenis surat" className="rounded-2xl border border-white bg-white/80 p-5 shadow-sm backdrop-blur">
            <h2 className="text-base font-bold text-navy">Yang paling sering diajukan</h2>
            <p className="mt-0.5 text-[13px] text-slate-600">
                {total} pengajuan di {jenis.length} jenis surat, {aktif} di antaranya aktif.
            </p>

            {total === 0 ? (
                <p className="mt-4 rounded-xl border border-dashed border-slate-300 px-4 py-3 text-[13px] text-slate-500">
                    Belum ada pengajuan masuk. Pita ini terisi setelah warga mulai mengajukan surat.
                </p>
            ) : (
                <>
                    <div aria-hidden="true" className="mt-4 flex h-3.5 gap-0.5 overflow-hidden rounded-full bg-slate-200/70">
                        {urut.map((j, i) => (
                            <span
                                key={j.id}
                                style={{ flexGrow: j.jumlah, '--d': `${i * 90}ms` }}
                                className={`bar-tumbuh h-full min-w-1.5 basis-0 transition-opacity ${nadaUntuk(j.id, j.aktif).bar} ${sorot && sorot !== j.id ? 'opacity-30' : ''}`}
                            />
                        ))}
                    </div>
                    <ul className="mt-3 flex flex-wrap gap-x-1 gap-y-1">
                        {urut.map((j) => (
                            <li key={j.id}>
                                <button
                                    type="button"
                                    onMouseEnter={() => onSorot(j.id)}
                                    onMouseLeave={() => onSorot(null)}
                                    onFocus={() => onSorot(j.id)}
                                    onBlur={() => onSorot(null)}
                                    className="inline-flex items-center gap-2 rounded-lg px-2 py-1 text-[13px] text-slate-600 transition-colors hover:bg-white focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary"
                                >
                                    <span className={`h-2.5 w-2.5 rounded-full ${nadaUntuk(j.id, j.aktif).bar}`} />
                                    <span className="font-semibold text-navy">{namaPendek(j.nama_surat)}</span>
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
