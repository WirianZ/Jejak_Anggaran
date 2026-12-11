import { Link } from '@inertiajs/react';
import { Eye } from 'lucide-react';
import SuratStatusBadge from '../shared/suratstatus';
import { tanggalIndo } from '../shared/format';
import { URL_MEJA, tombolKecil } from './gaya';

const tgl = (iso) => (iso ? tanggalIndo(iso) : '—');
// Petugas diisi bila server mengirimnya; pengajuan baru memang belum ada petugasnya.
const petugasDari = (p) => p.petugas ?? (p.status === 'diajukan' ? 'Belum ditangani' : '—');

function TombolDetail({ p }) {
    return (
        <Link href={`${URL_MEJA}/${p.id}`} className={tombolKecil}>
            <Eye className="h-4 w-4" aria-hidden="true" />
            Lihat detail<span className="sr-only"> pengajuan {p.nomor}</span>
        </Link>
    );
}

// Tabel di layar lebar, daftar kartu di HP.
export default function TabelPengajuan({ pengajuan }) {
    return (
        <>
            <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-left text-sm">
                    <caption className="sr-only">Daftar pengajuan surat</caption>
                    <thead className="border-y border-line bg-surface text-xs uppercase tracking-[0.06em] text-muted">
                        <tr>
                            <th scope="col" className="px-6 py-3 font-semibold">No. Pengajuan</th>
                            <th scope="col" className="px-3 py-3 font-semibold">Pemohon</th>
                            <th scope="col" className="px-3 py-3 font-semibold">Jenis surat</th>
                            <th scope="col" className="px-3 py-3 font-semibold">Tgl. pengajuan</th>
                            <th scope="col" className="px-3 py-3 font-semibold">Status</th>
                            <th scope="col" className="px-3 py-3 font-semibold">Petugas</th>
                            <th scope="col" className="px-6 py-3 text-right font-semibold">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                        {pengajuan.map((p) => (
                            <tr key={p.id} className="hover:bg-surface/60">
                                <td className="whitespace-nowrap px-6 py-3.5 font-mono text-xs font-semibold text-cta">{p.nomor}</td>
                                <td className="px-3 py-3.5 font-semibold text-navy">{p.pemohon}</td>
                                <td className="px-3 py-3.5 text-body">{p.jenis}</td>
                                <td className="whitespace-nowrap px-3 py-3.5 text-body">{tgl(p.tanggal)}</td>
                                <td className="px-3 py-3.5"><SuratStatusBadge status={p.status} /></td>
                                <td className="whitespace-nowrap px-3 py-3.5 text-body">{petugasDari(p)}</td>
                                <td className="px-6 py-3.5 text-right"><TombolDetail p={p} /></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <ul className="divide-y divide-line border-t border-line md:hidden">
                {pengajuan.map((p) => (
                    <li key={p.id} className="space-y-2.5 px-5 py-4">
                        <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                                <p className="font-semibold text-navy">{p.pemohon}</p>
                                <p className="font-mono text-xs text-cta">{p.nomor}</p>
                            </div>
                            <SuratStatusBadge status={p.status} />
                        </div>
                        <p className="text-[13px] text-body">{p.jenis}</p>
                        <dl className="grid grid-cols-2 gap-2 text-xs">
                            <div><dt className="text-muted">Tgl. pengajuan</dt><dd className="mt-0.5 font-medium text-navy">{tgl(p.tanggal)}</dd></div>
                            <div><dt className="text-muted">Petugas</dt><dd className="mt-0.5 font-medium text-navy">{petugasDari(p)}</dd></div>
                        </dl>
                        <TombolDetail p={p} />
                    </li>
                ))}
            </ul>
        </>
    );
}
