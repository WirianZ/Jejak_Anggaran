import { MapPinned, Phone } from 'lucide-react';
import Lembar from './lembar';
import Baris from './baris';

const WILAYAH = [['Nama desa', 'nama'], ['Kode desa', 'kode'], ['Kecamatan', 'kecamatan'], ['Kabupaten', 'kabupaten'], ['Provinsi', 'provinsi'], ['Kode pos', 'kode_pos']];
const KANTOR = [['Alamat lengkap', 'alamat'], ['Nomor telepon', 'telepon'], ['Email desa', 'email'], ['Website desa', 'website']];

function Kelompok({ judul, ikon: Ikon, kolom, props }) {
    return (
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-3.5 sm:p-4">
            <p className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-blue-700">
                <Ikon className="h-3.5 w-3.5 shrink-0 text-blue-600" aria-hidden="true" />
                {judul}
            </p>
            <dl>{kolom.map(([label, nama]) => <Baris key={nama} label={label} nama={nama} {...props} />)}</dl>
        </div>
    );
}

export default function Identitas(props) {
    return (
        <Lembar no="01" judul="Identitas Desa" ket="Data administratif, alamat kantor, dan kontak resmi desa.">
            <div className="grid gap-4 xl:grid-cols-2">
                <Kelompok judul="Wilayah administratif" ikon={MapPinned} kolom={WILAYAH} props={props} />
                <Kelompok judul="Kantor dan kontak" ikon={Phone} kolom={KANTOR} props={props} />
            </div>
        </Lembar>
    );
}
