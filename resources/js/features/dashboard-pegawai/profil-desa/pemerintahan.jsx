import { Plus, Trash2 } from 'lucide-react';
import { putih } from '../jenis-surat/bagian';
import Lembar from './lembar';
import Baris, { kolomProfil } from './baris';
import KartuOrang from './kartuorang';

export default function Pemerintahan({ data, setData, edit }) {
    const ubahPerangkat = (i, kunci, nilai) => setData('perangkat', data.perangkat.map((p, n) => (n === i ? { ...p, [kunci]: nilai } : p)));

    const tambahPerangkat = () => setData('perangkat', [...data.perangkat, { nama: '', jabatan: '' }]);
    const hapusPerangkat = (i) => setData('perangkat', data.perangkat.filter((_, n) => n !== i));

    return (
        <Lembar no="02" judul="Pemerintahan Desa" ket="Kepala desa, sekretaris, dan perangkat desa.">
            {!edit ? (
                <div>
                    <KartuOrang besar nama={data.kepala_nama} jabatan={data.jabatan} ket={data.masa_jabatan} />
                    <ul className="relative ml-7 space-y-3 border-l-2 border-[#F0E3C4] pb-1 pl-7 pt-5">
                        {[{ nama: data.sekretaris, jabatan: 'Sekretaris Desa' }, ...data.perangkat].map((p, i) => (
                            <li key={i} className="relative">
                                <span className="absolute -left-[1.95rem] top-1/2 h-0.5 w-7 bg-[#F0E3C4]" aria-hidden="true" />
                                <span className="absolute -left-[2.2rem] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#D4A24C] ring-4 ring-white" aria-hidden="true" />
                                <KartuOrang nama={p.nama} jabatan={p.jabatan} />
                            </li>
                        ))}
                    </ul>
                </div>
            ) : (
                <>
                    <dl>
                        {[['Nama kepala desa', 'kepala_nama'], ['NIK kepala desa (opsional)', 'kepala_nik'], ['Jabatan', 'jabatan'], ['Masa jabatan', 'masa_jabatan'], ['Nama sekretaris desa', 'sekretaris']].map(([label, nama]) => (
                            <Baris key={nama} label={label} nama={nama} data={data} setData={setData} edit inputMode={nama === 'kepala_nik' ? 'numeric' : undefined} maxLength={nama === 'kepala_nik' ? 16 : undefined} placeholder={nama === 'kepala_nik' ? 'Masukkan 16 digit NIK' : undefined} />
                        ))}
                    </dl>
                    <p className="pt-2 text-xs font-semibold text-muted">Perangkat desa lainnya</p>
                    {data.perangkat.map((p, i) => (
                        <div key={i} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
                            <input aria-label={`Nama perangkat ${i + 1}`} className={kolomProfil} value={p.nama} onChange={(e) => ubahPerangkat(i, 'nama', e.target.value)} />
                            <input aria-label={`Jabatan perangkat ${i + 1}`} className={kolomProfil} value={p.jabatan} onChange={(e) => ubahPerangkat(i, 'jabatan', e.target.value)} />
                            <button type="button" aria-label={`Hapus perangkat ${i + 1}`} onClick={() => hapusPerangkat(i)} className={`${putih} !px-3 text-alert`}><Trash2 className="h-4 w-4" /></button>
                        </div>
                    ))}
                    <button type="button" onClick={tambahPerangkat} className={putih}><Plus className="h-4 w-4" />Tambah perangkat</button>
                </>
            )}
        </Lembar>
    );
}
