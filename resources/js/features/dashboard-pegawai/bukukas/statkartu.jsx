// Kartu statistik Buku Kas: ikon, label, nilai, keterangan periode, dan info tambahan.
// ikon: elemen siap pakai (sama seperti StatCard proyek ini).
export default function StatKartu({ label, nilai, keterangan, tambahan, ikon, warna = 'bg-soft text-cta', nilaiKelas = 'text-navy' }) {
    return (
        <div className="rounded-2xl border border-line bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-center gap-3">
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${warna}`}>{ikon}</span>
                <p className="text-sm font-semibold leading-snug text-navy">{label}</p>
            </div>
            <p className={`mt-3 break-words text-2xl font-bold leading-tight tracking-[-0.02em] ${nilaiKelas}`}>{nilai}</p>
            {keterangan && <p className="mt-1 text-xs text-muted">{keterangan}</p>}
            {tambahan && <p className="mt-2 border-t border-line pt-2 text-xs font-medium text-body">{tambahan}</p>}
        </div>
    );
}
