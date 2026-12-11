// Kartu bagian dan daftar label-nilai, dipakai di halaman detail pengajuan.
export function Kartu({ judul, keterangan, aksi, children }) {
    return (
        <section className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <h2 className="text-base font-bold text-navy">{judul}</h2>
                    {keterangan && <p className="mt-0.5 text-[13px] text-muted">{keterangan}</p>}
                </div>
                {aksi}
            </div>
            <div className="mt-4">{children}</div>
        </section>
    );
}

export function Daftar({ baris }) {
    return (
        <dl className="grid gap-x-6 gap-y-3.5 text-sm sm:grid-cols-2">
            {baris.map((b) => (
                <div key={b.label} className={b.lebar ? 'sm:col-span-2' : undefined}>
                    <dt className="text-[13px] text-muted">{b.label}</dt>
                    <dd className="mt-0.5 break-words font-medium text-navy">{b.nilai || '—'}</dd>
                </div>
            ))}
        </dl>
    );
}
