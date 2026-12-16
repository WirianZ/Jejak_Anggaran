// Satu baris lembar data: nilai biasa saat mode lihat, input pada tempat yang sama saat mode edit.
export const kolomProfil =
    'h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-base text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-blue-500/20 sm:h-9 sm:text-xs';

export default function Baris({ label, nama, data, setData, edit, errors = {}, kosong = 'Belum diisi', tinggi = false, ...sisa }) {
    const nilai = data[nama] ?? '';
    const galat = errors[nama];
    return (
        <div className="grid gap-1 border-b border-slate-100 py-2.5 last:border-b-0 sm:grid-cols-[160px_1fr] sm:items-start sm:gap-3">
            <dt className="text-xs font-semibold text-slate-500 sm:pt-1.5">
                <label htmlFor={nama}>{label}</label>
            </dt>
            <dd className="min-w-0">
                {!edit ? (
                    <p className={`whitespace-pre-line text-xs sm:pt-1.5 sm:text-[13px] ${nilai ? 'font-semibold text-slate-900' : 'text-slate-400'}`}>
                        {nilai || kosong}
                    </p>
                ) : tinggi ? (
                    <textarea
                        id={nama}
                        rows={tinggi}
                        aria-invalid={!!galat}
                        className={`${kolomProfil} h-auto resize-y py-2 sm:h-auto`}
                        value={nilai}
                        onChange={(e) => setData(nama, e.target.value)}
                        {...sisa}
                    />
                ) : (
                    <input
                        id={nama}
                        aria-invalid={!!galat}
                        className={kolomProfil}
                        value={nilai}
                        onChange={(e) => setData(nama, e.target.value)}
                        {...sisa}
                    />
                )}
                {edit && galat && <p role="alert" className="mt-1 text-[11px] font-medium text-rose-600">{galat}</p>}
            </dd>
        </div>
    );
}
