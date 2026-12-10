import { MapPin } from 'lucide-react';
import { kartu } from '../jenis-surat/bagian';
import { ikonKotak } from './konstanta';

const Baris = ({ label, nilai, tebal }) => (
    <div>
        <p className="text-xs text-muted">{label}</p>
        <p className={`text-sm ${tebal ? 'font-bold text-navy' : 'text-body'}`}>{nilai || '-'}</p>
    </div>
);

export default function InfoDusun({ dusun }) {
    return (
        <section className={`${kartu} space-y-4`}>
            <div className="flex items-start gap-3">
                <span className={ikonKotak}><MapPin className="h-5 w-5" aria-hidden="true" /></span>
                <div className="flex-1">
                    <h2 className="text-lg font-bold text-navy">Dusun {dusun.nama}</h2>
                    <p className="text-xs text-muted">Desa Sukamaju · Kab. Bandung</p>
                </div>
                <span className="rounded-full bg-soft px-2.5 py-1 text-xs font-semibold text-primary-dark ring-1 ring-line">{dusun.kode}</span>
            </div>
            <div className="space-y-3 border-t border-line pt-4">
                <Baris label="Alamat kantor dusun" nilai={dusun.alamat} tebal />
                <Baris label="Keterangan" nilai={dusun.keterangan} tebal />
                <Baris label="Deskripsi wilayah" nilai={dusun.deskripsi} />
            </div>
        </section>
    );
}