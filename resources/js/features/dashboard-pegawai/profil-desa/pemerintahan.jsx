import { Bagian } from '../jenis-surat/bagian';
import Baris, { kolomProfil } from './baris';
import KartuOrang from './kartuorang';

export default function Pemerintahan({ data, setData, edit }) {
    const ubahPerangkat = (i, kunci, nilai) => setData('perangkat', data.perangkat.map((p, n) => (n === i ? { ...p, [kunci]: nilai } : p)));

    return (
        <Bagian judul="Pemerintahan Desa" ket="Kepala desa, sekretaris, dan perangkat desa.">
            {!edit ? (
                <div className="grid gap-3 sm:grid-cols-2">
                    <KartuOrang besar nama={data.kepala_nama} jabatan={data.jabatan} ket={data.masa_jabatan} />
                    <KartuOrang nama={data.sekretaris} jabatan="Sekretaris Desa" />
                    {data.perangkat.map((p, i) => <KartuOrang key={i} nama={p.nama} jabatan={p.jabatan} />)}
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
                        <div key={i} className="grid gap-3 sm:grid-cols-2">
                            <input aria-label={`Nama perangkat ${i + 1}`} className={kolomProfil} value={p.nama} onChange={(e) => ubahPerangkat(i, 'nama', e.target.value)} />
                            <input aria-label={`Jabatan perangkat ${i + 1}`} className={kolomProfil} value={p.jabatan} onChange={(e) => ubahPerangkat(i, 'jabatan', e.target.value)} />
                        </div>
                    ))}
                </>
            )}
        </Bagian>
    );
}