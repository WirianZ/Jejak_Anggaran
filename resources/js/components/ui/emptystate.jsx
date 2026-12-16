// Tampilan saat data kosong atau hasil pencarian tidak ditemukan.
export default function EmptyState({ ikon: Ikon, judul, deskripsi, aksi }) {
    return (
        <div className="flex flex-col items-center px-6 py-12 text-center">
            {Ikon && (
                <span className="grid h-14 w-14 place-items-center rounded-2xl border border-blue-100 bg-blue-50 text-blue-600">
                    <Ikon className="h-7 w-7" aria-hidden="true" />
                </span>
            )}
            <p className="mt-4 text-base font-bold text-slate-900">{judul}</p>
            {deskripsi && <p className="mt-1 max-w-sm text-sm text-slate-500">{deskripsi}</p>}
            {aksi && <div className="mt-4">{aksi}</div>}
        </div>
    );
}