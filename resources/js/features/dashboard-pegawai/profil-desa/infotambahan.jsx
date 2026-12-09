import { useState } from 'react';
import { Bagian } from '../jenis-surat/bagian';
import Baris from './baris';
import BatasMataAngin from './batasmataangin';

const TAB = [{ id: 'sejarah', label: 'Sejarah' }, { id: 'visi_misi', label: 'Visi dan misi' }, { id: 'deskripsi', label: 'Deskripsi' }, { id: 'batas', label: 'Batas wilayah' }];

export default function InfoTambahan(props) {
    const [tab, setTab] = useState('sejarah');
    return (
        <Bagian judul="Informasi Tambahan" ket="Media, tentang desa, dan batas administratif wilayah.">
            <div role="tablist" className="flex flex-wrap gap-2">
                {TAB.map((t) => (
                    <button key={t.id} role="tab" type="button" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
                        className={`rounded-full border px-4 py-1.5 text-[13px] font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${tab === t.id ? 'border-cta bg-cta text-white' : 'border-edge bg-white text-navy hover:border-primary'}`}>{t.label}</button>
                ))}
            </div>
            <div role="tabpanel" className="pt-2">
                {tab === 'batas' ? <BatasMataAngin {...props} /> : (
                    <dl><Baris key={tab} label={TAB.find((t) => t.id === tab).label} nama={tab} tinggi={5} {...props} /></dl>
                )}
            </div>
        </Bagian>
    );
}