import { Plus, Trash2 } from 'lucide-react';
import { aksiHapus } from '../../../components/ui/aksi';
import Lembar from './lembar';
import Baris, { kolomProfil } from './baris';
import KartuOrang from './kartuorang';

export default function Pemerintahan({ data, setData, edit, errors = {} }) {
    const ubahPerangkat = (i, kunci, nilai) => setData('perangkat', data.perangkat.map((p, n) => (n === i ? { ...p, [kunci]: nilai } : p)));

    const tambahPerangkat = () => setData('perangkat', [...data.perangkat, { nama: '', jabatan: '' }]);
    const hapusPerangkat = (i) => setData('perangkat', data.perangkat.filter((_, n) => n !== i));

    return (
        <Lembar no="02" judul="Pemerintahan Desa" ket="Kepala desa, sekretaris, dan perangkat desa.">
            {!edit ? (
                <div>
                    <KartuOrang besar nama={data.kepala_nama} jabatan={data.jabatan} ket={data.masa_jabatan} />
                    <ul className="relative ml-6 space-y-2.5 border-l-2 border-slate-200 pb-1 pl-6 pt-4 sm:ml-7 sm:pl-7">
                        {[{ nama: data.sekretaris, jabatan: 'Sekretaris Desa' }, ...data.perangkat].map((p, i) => (
                            <li key={i} className="relative">
                                <span className="absolute -left-[1.55rem] top-1/2 h-0.5 w-6 bg-slate-200 sm:-left-[1.8rem] sm:w-7" aria-hidden="true" />
                                <span className="absolute -left-[1.8rem] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-blue-600 ring-4 ring-white sm:-left-[2.05rem]" aria-hidden="true" />
                                <KartuOrang nama={p.nama} jabatan={p.jabatan} />
                            </li>
                        ))}
                    </ul>
                </div>
            ) : (
                <>
                    <dl className="rounded-xl border border-slate-200/80 bg-slate-50/50 px-3.5 py-1 sm:px-4">
                        {[['Nama kepala desa', 'kepala_nama'], ['NIK kepala desa (opsional)', 'kepala_nik'], ['Jabatan', 'jabatan'], ['Masa jabatan', 'masa_jabatan'], ['Nama sekretaris desa', 'sekretaris']].map(([label, nama]) => (
                            <Baris
                                key={nama}
                                label={label}
                                nama={nama}
                                data={data}
                                setData={setData}
                                edit
                                errors={errors}
                                inputMode={nama === 'kepala_nik' ? 'numeric' : undefined}
                                maxLength={nama === 'kepala_nik' ? 16 : undefined}
                                placeholder={nama === 'kepala_nik' ? 'Masukkan 16 digit NIK' : undefined}
                            />
                        ))}
                    </dl>

                    <div className="space-y-2.5 pt-1">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Perangkat desa lainnya</p>
                        {data.perangkat.map((p, i) => (
                            <div key={i} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto] sm:items-center">
                                <input aria-label={`Nama perangkat ${i + 1}`} placeholder="Nama perangkat" className={kolomProfil} value={p.nama} onChange={(e) => ubahPerangkat(i, 'nama', e.target.value)} />
                                <input aria-label={`Jabatan perangkat ${i + 1}`} placeholder="Jabatan" className={kolomProfil} value={p.jabatan} onChange={(e) => ubahPerangkat(i, 'jabatan', e.target.value)} />
                                <button type="button" aria-label={`Hapus perangkat ${i + 1}`} title="Hapus perangkat" onClick={() => hapusPerangkat(i)} className={aksiHapus}>
                                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                                </button>
                            </div>
                        ))}
                        <button
                            type="button"
                            onClick={tambahPerangkat}
                            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30"
                        >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            Tambah perangkat
                        </button>
                    </div>
                </>
            )}
        </Lembar>
    );
}
