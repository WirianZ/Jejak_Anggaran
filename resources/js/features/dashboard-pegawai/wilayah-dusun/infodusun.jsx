import PetaMini from './petamini';
import { panel } from './konstanta';

const Baris = ({ label, nilai, tebal }) => (
    <div>
        <p className="text-xs text-body">{label}</p>
        <p className={`text-sm ${tebal ? 'font-bold text-navy' : 'text-body'}`}>{nilai || '-'}</p>
    </div>
);

// Kepala kartu berupa siluet peta dusun, lalu data wilayahnya.
export default function InfoDusun({ dusun }) {
    return (
        <section className={`${panel} overflow-hidden`}>
            <div className="relative h-40 bg-[#ECF6F3] sm:h-48">
                <PetaMini dusun={dusun} className="absolute inset-0 h-full w-full" />
                <span className="absolute left-4 top-4 rounded-lg bg-white/90 px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-[#0F766E] ring-1 ring-[#CFE8E1]">{dusun.kode}</span>
            </div>
            <div className="space-y-4 p-5 sm:p-6">
                <div>
                    <h2 className="text-xl font-bold tracking-[-0.01em] text-navy">Dusun {dusun.nama}</h2>
                    <p className="text-xs text-body">Desa Sukamaju · Kab. Bandung</p>
                </div>
                <div className="space-y-3 border-t border-line pt-4">
                    <Baris label="Alamat kantor dusun" nilai={dusun.alamat} tebal />
                    <Baris label="Keterangan" nilai={dusun.keterangan} tebal />
                    <Baris label="Deskripsi wilayah" nilai={dusun.deskripsi} />
                </div>
            </div>
        </section>
    );
}
