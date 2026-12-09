// Satu baris lembar data: nilai biasa saat mode lihat, input pada tempat yang sama saat mode edit.
export const kolomProfil = 'h-10 w-full rounded-xl border border-edge bg-white px-3.5 text-sm text-navy placeholder:text-[#94A3B8] focus:border-primary-dark focus:outline-none focus:ring-[3px] focus:ring-primary/30';

export default function Baris({ label, nama, data, setData, edit, kosong = 'Belum diisi', tinggi = false, ...sisa }) {
    const nilai = data[nama] ?? '';
    return (
        <div className="grid gap-1 border-b border-dashed border-line py-3 last:border-b-0 sm:grid-cols-[170px_1fr] sm:gap-4">
            <dt className="pt-2 text-xs font-semibold text-muted"><label htmlFor={nama}>{label}</label></dt>
            <dd className="min-w-0">
                {!edit ? (
                    <p className={`whitespace-pre-line pt-1.5 text-sm ${nilai ? 'font-semibold text-navy' : 'text-muted'}`}>{nilai || kosong}</p>
                ) : tinggi ? (
                    <textarea id={nama} rows={tinggi} className={`${kolomProfil} h-auto py-2.5`} value={nilai} onChange={(e) => setData(nama, e.target.value)} {...sisa} />
                ) : (
                    <input id={nama} className={kolomProfil} value={nilai} onChange={(e) => setData(nama, e.target.value)} {...sisa} />
                )}
            </dd>
        </div>
    );
}