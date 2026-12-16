import PetaMini from './petamini';

const Baris = ({ label, nilai, tebal }) => (
    <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{label}</p>
        <p className={`mt-0.5 text-xs sm:text-[13px] ${tebal ? 'font-bold text-slate-900' : 'leading-relaxed text-slate-600'}`}>{nilai || '-'}</p>
    </div>
);

// Kepala kartu berupa siluet peta dusun, lalu data wilayahnya.
export default function InfoDusun({ dusun }) {
    return (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="relative h-36 border-b border-blue-100 bg-blue-50/60 sm:h-44">
                <PetaMini dusun={dusun} className="absolute inset-0 h-full w-full" />
                <span className="absolute left-3.5 top-3.5 rounded-lg border border-blue-200/80 bg-white/95 px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-wider text-blue-700">
                    {dusun.kode}
                </span>
            </div>
            <div className="space-y-4 p-4 sm:p-5">
                <div>
                    <h2 className="text-lg font-extrabold tracking-tight text-slate-900">Dusun {dusun.nama}</h2>
                    <p className="text-xs text-slate-500">Desa Sukamaju · Kab. Bandung</p>
                </div>
                <div className="space-y-3 border-t border-slate-100 pt-3.5">
                    <Baris label="Alamat kantor dusun" nilai={dusun.alamat} tebal />
                    <Baris label="Keterangan" nilai={dusun.keterangan} tebal />
                    <Baris label="Deskripsi wilayah" nilai={dusun.deskripsi} />
                </div>
            </div>
        </section>
    );
}
