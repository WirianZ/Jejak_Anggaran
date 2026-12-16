// Kartu statistik Buku Kas ringkas: label atas + chip ikon, nilai tabular-nums pas 1 baris, keterangan & info tambahan.
export default function StatKartu({
    label,
    nilai,
    keterangan,
    tambahan,
    ikon,
    warna = 'border-slate-200/80 bg-slate-50 text-slate-600',
    nilaiKelas = 'text-slate-900',
}) {
    return (
        <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition-all duration-200 hover:border-blue-300 hover:shadow-md">
            <div>
                <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate text-[10.5px] font-bold uppercase tracking-wider text-slate-500">{label}</h3>
                    <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border ${warna}`}>{ikon}</span>
                </div>
                <p className={`mt-2 truncate text-base font-extrabold leading-tight tracking-tight tabular-nums sm:text-[17px] ${nilaiKelas}`} title={String(nilai)}>
                    {nilai}
                </p>
                {keterangan && <p className="mt-0.5 truncate text-[10.5px] text-slate-400">{keterangan}</p>}
            </div>
            {tambahan && <p className="mt-2.5 truncate border-t border-slate-100 pt-2 text-[10.5px] font-medium text-slate-500">{tambahan}</p>}
        </article>
    );
}
