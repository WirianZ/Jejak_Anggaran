import { Bagian } from '../jenis-surat/bagian';
import Baris from './baris';

const KOLOM = [
    ['Nama desa', 'nama'], ['Kode desa', 'kode'], ['Kecamatan', 'kecamatan'], ['Kabupaten', 'kabupaten'], ['Provinsi', 'provinsi'],
    ['Kode pos', 'kode_pos'], ['Alamat lengkap', 'alamat'], ['Nomor telepon', 'telepon'], ['Email desa', 'email'], ['Website desa', 'website'],
];

export default function Identitas(props) {
    return (
        <Bagian judul="Identitas Desa" ket="Data administratif, alamat kantor, dan kontak resmi desa.">
            <dl>{KOLOM.map(([label, nama]) => <Baris key={nama} label={label} nama={nama} {...props} />)}</dl>
        </Bagian>
    );
}