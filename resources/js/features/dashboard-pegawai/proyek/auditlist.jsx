import { useState } from 'react';
import { SearchX, ShieldCheck } from 'lucide-react';
import EmptyState from '../../../components/ui/emptystate';
import SearchInput from '../../../components/ui/searchinput';
import AuditCard from './auditcard';
import { STATUS_AUDIT, URUTAN_STATUS_AUDIT } from './proyekstatus';

// Daftar laporan audit satu proyek: saring per status dan cari judul atau isi laporan.
// Pencarian tidak menyentuh nama pelapor, supaya identitas tidak bisa ditebak lewat pencarian.
export default function AuditList({ audit, onBuka }) {
    const [status, setStatus] = useState('semua');
    const [kata, setKata] = useState('');

    const jumlah = (s) => (s === 'semua' ? audit.length : audit.filter((a) => a.status === s).length);
    const q = kata.trim().toLowerCase();
    const tampil = audit
        .filter((a) => (status === 'semua' || a.status === status) && (!q || a.judul.toLowerCase().includes(q) || a.isi.toLowerCase().includes(q)))
        .sort((a, b) => b.tanggal.localeCompare(a.tanggal));

    if (audit.length === 0) {
        return (
            <div className="rounded-2xl border border-line bg-white shadow-sm">
                <EmptyState ikon={ShieldCheck} judul="Belum ada laporan audit" deskripsi="Laporan warga mengenai proyek ini akan muncul di sini." />
            </div>
        );
    }

    const pil = (id, label) => (
        <button
            key={id}
            type="button"
            aria-pressed={status === id}
            onClick={() => setStatus(id)}
            className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${status === id ? 'border-cta bg-cta text-white' : 'border-edge bg-white text-navy hover:border-primary'}`}
        >
            {label}
            <span className={`rounded-full px-1.5 text-[11px] ${status === id ? 'bg-white/25' : 'bg-surface text-body'}`}>{jumlah(id)}</span>
        </button>
    );

    return (
        <section aria-label="Daftar laporan audit" className="space-y-4">
            <div className="rounded-2xl border border-line bg-white p-4 shadow-sm sm:p-5">
                <div className="-mx-1 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    <div className="flex w-max gap-2" role="group" aria-label="Saring menurut status laporan">
                        {pil('semua', 'Semua')}
                        {URUTAN_STATUS_AUDIT.map((s) => pil(s, STATUS_AUDIT[s].label))}
                    </div>
                </div>
                <SearchInput value={kata} onChange={setKata} placeholder="Cari judul atau isi laporan…" label="Cari laporan audit" className="mt-3" />
            </div>

            {tampil.length === 0 ? (
                <div className="rounded-2xl border border-line bg-white shadow-sm">
                    <EmptyState ikon={SearchX} judul="Tidak ada laporan yang cocok" deskripsi="Ganti status atau kata kunci pencarian." aksi={<button type="button" onClick={() => { setStatus('semua'); setKata(''); }} className="inline-flex h-10 items-center rounded-xl border border-edge bg-white px-4 text-sm font-semibold text-navy hover:border-primary hover:bg-surface">Reset</button>} />
                </div>
            ) : (
                <div className="space-y-3">
                    {tampil.map((a) => <AuditCard key={a.id} laporan={a} onBuka={onBuka} />)}
                </div>
            )}
        </section>
    );
}
