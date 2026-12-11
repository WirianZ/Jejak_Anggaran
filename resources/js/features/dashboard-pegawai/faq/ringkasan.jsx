import { Eye, EyeOff, MessageCircleQuestion } from 'lucide-react';
import { kartu } from '../jenis-surat/bagian';
import { ikonKotak } from './konstanta';

const pad = (n) => String(n).padStart(2, '0');

function Kotak({ ikon: Ikon, nilai, label, ket }) {
    return (
        <div className="flex flex-1 items-center gap-4">
            <span className={ikonKotak}><Ikon className="h-5 w-5" aria-hidden="true" /></span>
            <div>
                <p className="text-sm font-semibold text-navy"><b className="mr-2 text-2xl">{pad(nilai)}</b>{label}</p>
                <p className="text-xs text-muted">{ket}</p>
            </div>
        </div>
    );
}

export default function Ringkasan({ faq }) {
    const aktif = faq.filter((f) => f.tampil).length;
    return (
        <div className={`${kartu} flex flex-col gap-4 sm:flex-row sm:divide-x sm:divide-line [&>*:not(:first-child)]:sm:pl-6`}>
            <Kotak ikon={MessageCircleQuestion} nilai={faq.length} label="Total pertanyaan" ket="Semua FAQ" />
            <Kotak ikon={Eye} nilai={aktif} label="FAQ aktif" ket="Terlihat di halaman publik" />
            <Kotak ikon={EyeOff} nilai={faq.length - aktif} label="FAQ tersembunyi" ket="Tidak terlihat oleh warga" />
        </div>
    );
}