import { usePage } from '@inertiajs/react';

export const URL_JENIS = '/dashboard/pegawai/master-jenis-surat';
export const kartu = 'rounded-2xl border border-line bg-white p-5 shadow-sm';
const dasar = 'inline-flex h-10 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary disabled:opacity-60';
export const biru = `${dasar} border-cta bg-cta text-white hover:bg-cta-hover`;
export const putih = `${dasar} border-edge bg-white text-navy hover:border-primary hover:bg-surface`;

export function Lencana({ aktif }) {
    const warna = aktif ? 'bg-[#DCFCE7] text-[#166534] ring-[#BBF7D0]' : 'bg-surface text-body ring-line';
    return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${warna}`}>{aktif ? 'Aktif' : 'Nonaktif'}</span>;
}

export function Pesan() {
    const { sukses, galat } = usePage().props.flash ?? {};
    if (!sukses && !galat) return null;
    return <p role="status" className={`rounded-xl border px-4 py-3 text-sm ${galat ? 'border-[#F3CBD1] bg-[#FDF3F4] text-[#7F2A36]' : 'border-[#A6E5C0] bg-[#ECFDF3] text-[#14532D]'}`}>{galat || sukses}</p>;
}

// Satu dokumen per baris; akhiran "|opsional" berarti "Jika ada".
export const bacaDokumen = (teks) =>
    teks.split('\n').filter(Boolean).map((b) => {
        const [nama, tanda] = b.split('|');
        return { nama, wajib: tanda !== 'opsional' };
    });

export function Bagian({ no, judul, ket, children }) {
    return (
        <section className={`${kartu} space-y-3`}>
            <div className="flex gap-3">
                {no && <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-soft text-xs font-bold text-primary-dark">{no}</span>}
                <div>
                    <h2 className="font-bold text-navy">{judul}</h2>
                    <p className="text-[13px] text-muted">{ket}</p>
                </div>
            </div>
            {children}
        </section>
    );
}