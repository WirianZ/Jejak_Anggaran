// Tampilan saat data kosong atau hasil pencarian tidak ditemukan.
export default function EmptyState({ ikon: Ikon, judul, deskripsi, aksi }) {
    return (
        <div className="flex flex-col items-center px-6 py-12 text-center">
            {Ikon && (
                <span className="grid h-14 w-14 place-items-center rounded-full bg-soft text-primary-dark">
                    <Ikon className="h-7 w-7" aria-hidden="true" />
                </span>
            )}
            <p className="mt-4 text-base font-bold text-navy">{judul}</p>
            {deskripsi && <p className="mt-1 max-w-sm text-sm text-muted">{deskripsi}</p>}
            {aksi && <div className="mt-4">{aksi}</div>}
        </div>
    );
}