import { useState } from 'react';
import { Quote } from 'lucide-react';
import Lembar from './lembar';
import Baris from './baris';
import BatasMataAngin from './batasmataangin';

const TAB = [
    { id: 'sejarah', label: 'Sejarah' },
    { id: 'visi_misi', label: 'Visi & Misi' },
    { id: 'deskripsi', label: 'Deskripsi' },
    { id: 'batas', label: 'Batas Wilayah' },
];

// Memisahkan teks "Visi: ...\nMisi: ..." menjadi dua bagian. Mengembalikan null bila format tidak dikenali,
// sehingga teksnya ditampilkan apa adanya.
function pisahVisiMisi(teks = '') {
    const hasil = { visi: [], misi: [] };
    let kini = null;
    teks.split('\n').forEach((baris) => {
        const m = baris.match(/^\s*(visi|misi)\s*:\s*(.*)$/i);
        if (m) {
            kini = m[1].toLowerCase();
            if (m[2]) hasil[kini].push(m[2]);
        } else if (kini && baris.trim()) {
            hasil[kini].push(baris.trim());
        }
    });
    return hasil.visi.length || hasil.misi.length ? hasil : null;
}

const Prasasti = ({ teks }) => (
    <div className="relative rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 sm:p-5">
        <Quote className="absolute right-4 top-4 h-7 w-7 text-blue-600 opacity-[0.12]" aria-hidden="true" />
        {teks ? (
            <p className="relative whitespace-pre-line pr-6 text-xs leading-relaxed text-slate-700 sm:text-[13.5px] sm:leading-7">
                {teks}
            </p>
        ) : (
            <p className="text-xs text-slate-400">Belum diisi</p>
        )}
    </div>
);

function VisiMisi({ teks }) {
    const v = pisahVisiMisi(teks);
    if (!v) return <Prasasti teks={teks} />;
    return (
        <div className="grid gap-3.5 md:grid-cols-[1fr_1.2fr]">
            <div className="relative overflow-hidden rounded-xl bg-blue-600 p-4 text-white shadow-xs sm:p-5">
                <Quote className="absolute -right-2 -top-2 h-14 w-14 text-white opacity-[0.1]" aria-hidden="true" />
                <p className="text-[10.5px] font-bold uppercase tracking-wider text-blue-100">Visi</p>
                <p className="mt-1.5 text-sm font-bold leading-snug sm:text-base">{v.visi.join(' ') || '-'}</p>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 sm:p-5">
                <p className="text-[10.5px] font-bold uppercase tracking-wider text-blue-700">Misi</p>
                {v.misi.length > 1 ? (
                    <ol className="mt-2.5 space-y-2">
                        {v.misi.map((m, i) => (
                            <li key={i} className="flex gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-[13px]">
                                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md border border-blue-200/80 bg-blue-50 text-[10.5px] font-bold text-blue-700 tabular-nums">
                                    {i + 1}
                                </span>
                                <span>{m}</span>
                            </li>
                        ))}
                    </ol>
                ) : (
                    <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-[13px]">{v.misi[0] || '-'}</p>
                )}
            </div>
        </div>
    );
}

export default function InfoTambahan(props) {
    const [tab, setTab] = useState('sejarah');
    const { data, edit } = props;
    return (
        <Lembar no="03" judul="Informasi Tambahan" ket="Sejarah, visi misi, deskripsi desa, dan batas administratif wilayah.">
            <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <div role="tablist" className="inline-flex w-max gap-1 rounded-xl border border-slate-200 bg-slate-50/70 p-1">
                    {TAB.map((t) => {
                        const on = tab === t.id;
                        return (
                            <button
                                key={t.id}
                                role="tab"
                                type="button"
                                aria-selected={on}
                                onClick={() => setTab(t.id)}
                                className={`h-8 whitespace-nowrap rounded-lg px-3.5 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30 ${
                                    on
                                        ? 'bg-blue-600 text-white shadow-2xs'
                                        : 'text-slate-600 hover:bg-white hover:text-slate-900'
                                }`}
                            >
                                {t.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div role="tabpanel" className="pt-0.5">
                {tab === 'batas' ? (
                    <BatasMataAngin {...props} />
                ) : edit ? (
                    <dl className="rounded-xl border border-slate-200/80 bg-slate-50/50 px-3.5 py-1 sm:px-4">
                        <Baris key={tab} label={TAB.find((t) => t.id === tab).label} nama={tab} tinggi={5} {...props} />
                    </dl>
                ) : tab === 'visi_misi' ? (
                    <VisiMisi teks={data.visi_misi} />
                ) : (
                    <Prasasti teks={data[tab]} />
                )}
            </div>
        </Lembar>
    );
}
