import { useState } from 'react';
import { Quote } from 'lucide-react';
import Lembar from './lembar';
import Baris from './baris';
import BatasMataAngin from './batasmataangin';

const TAB = [{ id: 'sejarah', label: 'Sejarah' }, { id: 'visi_misi', label: 'Visi dan misi' }, { id: 'deskripsi', label: 'Deskripsi' }, { id: 'batas', label: 'Batas wilayah' }];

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
    <div className="relative rounded-2xl bg-[#FFFCF5] p-5 ring-1 ring-[#F0E3C4] sm:p-6">
        <Quote className="absolute right-4 top-4 h-8 w-8 text-[#B45309] opacity-[0.15]" aria-hidden="true" />
        {teks ? (
            <p className="whitespace-pre-line text-[15px] leading-7 text-navy first-letter:float-left first-letter:mr-2.5 first-letter:text-5xl first-letter:font-extrabold first-letter:leading-[0.85] first-letter:text-[#B45309]">{teks}</p>
        ) : (
            <p className="text-sm text-muted">Belum diisi</p>
        )}
    </div>
);

function VisiMisi({ teks }) {
    const v = pisahVisiMisi(teks);
    if (!v) return <Prasasti teks={teks} />;
    return (
        <div className="grid gap-4 md:grid-cols-[1fr_1.2fr]">
            <div className="relative overflow-hidden rounded-2xl bg-navy p-5 text-white sm:p-6">
                <Quote className="absolute -right-2 -top-2 h-16 w-16 text-white opacity-[0.08]" aria-hidden="true" />
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5D58A]">Visi</p>
                <p className="mt-2 text-lg font-bold leading-snug tracking-[-0.01em]">{v.visi.join(' ') || '-'}</p>
            </div>
            <div className="rounded-2xl bg-[#FFFCF5] p-5 ring-1 ring-[#F0E3C4] sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#92400E]">Misi</p>
                {v.misi.length > 1 ? (
                    <ol className="mt-2 space-y-2">
                        {v.misi.map((m, i) => (
                            <li key={i} className="flex gap-3 text-sm text-navy"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-[#FEF3C7] text-xs font-bold text-[#92400E]">{i + 1}</span>{m}</li>
                        ))}
                    </ol>
                ) : (
                    <p className="mt-2 text-sm leading-6 text-navy">{v.misi[0] || '-'}</p>
                )}
            </div>
        </div>
    );
}

export default function InfoTambahan(props) {
    const [tab, setTab] = useState('sejarah');
    const { data, edit } = props;
    return (
        <Lembar no="03" judul="Informasi Tambahan" ket="Media, tentang desa, dan batas administratif wilayah.">
            <div role="tablist" className="flex flex-wrap gap-2">
                {TAB.map((t) => (
                    <button key={t.id} role="tab" type="button" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
                        className={`rounded-full border px-4 py-1.5 text-[13px] font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${tab === t.id ? 'border-[#92400E] bg-[#92400E] text-white' : 'border-[#F0E3C4] bg-white text-navy hover:border-[#D4A24C]'}`}>{t.label}</button>
                ))}
            </div>
            <div role="tabpanel" className="pt-1">
                {tab === 'batas' ? <BatasMataAngin {...props} /> : edit ? (
                    <dl><Baris key={tab} label={TAB.find((t) => t.id === tab).label} nama={tab} tinggi={5} {...props} /></dl>
                ) : tab === 'visi_misi' ? <VisiMisi teks={data.visi_misi} /> : <Prasasti teks={data[tab]} />}
            </div>
        </Lembar>
    );
}
