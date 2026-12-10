import { MapPinned, Phone } from 'lucide-react';
import Lembar from './lembar';
import Baris from './baris';

const WILAYAH = [['Nama desa', 'nama'], ['Kode desa', 'kode'], ['Kecamatan', 'kecamatan'], ['Kabupaten', 'kabupaten'], ['Provinsi', 'provinsi'], ['Kode pos', 'kode_pos']];
const KANTOR = [['Alamat lengkap', 'alamat'], ['Nomor telepon', 'telepon'], ['Email desa', 'email'], ['Website desa', 'website']];

function Kelompok({ judul, ikon: Ikon, kolom, props }) {
    return (
        <div className="rounded-2xl bg-[#FFFCF5] p-4 ring-1 ring-[#F0E3C4]">
            <p className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#92400E]"><Ikon className="h-4 w-4" aria-hidden="true" />{judul}</p>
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
