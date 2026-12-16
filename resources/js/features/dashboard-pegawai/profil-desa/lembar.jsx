// Pembungkus tiap bagian halaman Profil Desa dengan gaya kartu putih lembut seragam.
export default function Lembar({ no, judul, ket, children }) {
    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <header className="flex items-start gap-3 border-b border-slate-100 pb-3.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-blue-100 bg-blue-50 text-xs font-extrabold text-blue-600 tabular-nums">
                    {no}
                </span>
                <div className="min-w-0">
                    <h2 className="text-[15px] font-bold tracking-tight text-slate-900">{judul}</h2>
                    <p className="mt-0.5 text-xs text-slate-500">{ket}</p>
                </div>
            </header>
            <div className="mt-4 space-y-4">{children}</div>
        </section>
    );
}
