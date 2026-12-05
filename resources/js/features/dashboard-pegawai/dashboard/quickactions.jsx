import { Archive, ChevronRight, FileSearch, Users } from 'lucide-react';

const dasar = 'flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm font-semibold transition-colors';

function Aksi({ ikon: Ikon, label, onClick, siap = true }) {
    if (!siap) {
        return (
            <button type="button" disabled title="Halaman ini segera hadir" className={`${dasar} cursor-not-allowed border-line bg-surface text-[#94A3B8]`}>
                <Ikon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="flex-1">{label}</span>
                <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-muted ring-1 ring-line">Segera</span>
            </button>
        );
    }
    return (
        <button type="button" onClick={onClick} className={`${dasar} border-edge bg-white text-navy hover:border-primary hover:bg-surface focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary`}>
            <Ikon className="h-5 w-5 shrink-0 text-cta" aria-hidden="true" />
            <span className="flex-1">{label}</span>
            <ChevronRight className="h-4 w-4 text-[#7C8CA0]" aria-hidden="true" />
        </button>
    );
}

// Pintasan. "Lihat Pengajuan Surat" langsung menyaring tabel ke status Menunggu Verifikasi.
// Dua lainnya aktif setelah halamannya dibuat (ubah `siap` dan beri tombol link ke href-nya).
export default function QuickActions({ onLihatPengajuan }) {
    return (
        <section aria-label="Pintasan" className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-sm font-bold text-navy">Pintasan</h2>
            <div className="mt-3 space-y-2">
                <Aksi ikon={FileSearch} label="Lihat Pengajuan Surat" onClick={onLihatPengajuan} />
                <Aksi ikon={Users} label="Kelola Pegawai" siap={false} />
                <Aksi ikon={Archive} label="Buka Arsip Surat" siap={false} />
            </div>
        </section>
    );
}
