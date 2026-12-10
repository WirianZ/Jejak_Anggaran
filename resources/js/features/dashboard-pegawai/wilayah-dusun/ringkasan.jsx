import { Map, Users } from 'lucide-react';
import { kartu } from '../jenis-surat/bagian';
import { ikonKotak } from './konstanta';

function Kotak({ ikon: Ikon, label, nilai, ket }) {
    return (
        <div className={`${kartu} flex items-center gap-4`}>
            <span className={ikonKotak}><Ikon className="h-5 w-5" aria-hidden="true" /></span>
            <div>
                <p className="text-xs font-semibold text-muted">{label}</p>
                <p className="text-2xl font-bold text-navy">{nilai}</p>
                <p className="text-xs text-muted">{ket}</p>
            </div>
        </div>
    );
}

export default function Ringkasan({ dusun }) {
    const adaKepala = dusun.filter((d) => d.kepala).length;
    const kosong = dusun.length - adaKepala;
    return (
        <div className="grid gap-4 sm:grid-cols-2">
            <Kotak ikon={Map} label="Total dusun" nilai={dusun.length} ket="Dusun terdaftar di Desa Sukamaju" />
            <Kotak ikon={Users} label="Total kepala dusun" nilai={adaKepala} ket={kosong ? `${kosong} dusun belum memiliki kepala dusun` : 'Semua dusun sudah memiliki kepala dusun'} />
        </div>
    );
}