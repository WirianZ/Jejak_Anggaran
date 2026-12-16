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
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                <EmptyState ikon={ShieldCheck} judul="Belum ada laporan audit" deskripsi="Laporan warga mengenai proyek ini akan muncul di sini." />
            </div>
        );
    }

    const pil = (id, label) => {
        const on = status === id;
        return (
            <button
                key={id}
                type="button"
                aria-pressed={on}
                onClick={() => setStatus(id)}
                className={`inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 text-xs font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30 ${
                    on
                        ? 'border-blue-600 bg-blue-600 text-white shadow-xs shadow-blue-600/20'
                        : 'border-slate-200 bg-slate-50/70 text-slate-600 hover:border-blue-200 hover:bg-blue-50/60 hover:text-blue-700'
                }`}
            >
                <span>{label}</span>
                <span
                    className={`grid h-[18px] min-w-[18px] place-items-center rounded-full px-1 text-[10px] font-bold leading-none tabular-nums ${
                        on ? 'bg-white/20 text-white' : 'border border-slate-200/80 bg-white text-slate-500'
                    }`}
                >
                    {jumlah(id)}
                </span>
            </button>
        );
    };

    return (
        <section aria-label="Daftar laporan audit" className="space-y-4">
            <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                <div className="-mx-4 overflow-x-auto border-b border-slate-100 px-4 pb-3 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    <div className="flex w-max gap-1.5 sm:w-auto sm:flex-wrap" role="group" aria-label="Saring menurut status laporan">
                        {pil('semua', 'Semua')}
                        {URUTAN_STATUS_AUDIT.map((s) => pil(s, STATUS_AUDIT[s].label))}
                    </div>
                </div>
                <SearchInput value={kata} onChange={setKata} placeholder="Cari judul atau isi laporan…" label="Cari laporan audit" />
            </div>

            {tampil.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <EmptyState
                        ikon={SearchX}
                        judul="Tidak ada laporan yang cocok"
                        deskripsi="Ganti status atau kata kunci pencarian."
                        aksi={
                            <button
                                type="button"
                                onClick={() => { setStatus('semua'); setKata(''); }}
                                className="inline-flex h-9 items-center rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                            >
                                Reset filter
                            </button>
                        }
                    />
                </div>
            ) : (
                <div className="space-y-3">
                    {tampil.map((a) => <AuditCard key={a.id} laporan={a} onBuka={onBuka} />)}
                </div>
            )}
        </section>
    );
}
