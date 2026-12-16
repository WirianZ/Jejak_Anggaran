import { Link } from '@inertiajs/react';
import { Eye } from 'lucide-react';
import { aksiLihat } from '../../../components/ui/aksi';
import SuratStatusBadge from '../shared/suratstatus';
import { tanggalIndo } from '../shared/format';
import { URL_MEJA } from './gaya';

const tgl = (iso) => (iso ? tanggalIndo(iso) : '—');
// Petugas diisi bila server mengirimnya; pengajuan baru memang belum ada petugasnya.
const petugasDari = (p) => p.petugas ?? (p.status === 'diajukan' ? 'Belum ditangani' : '—');

function TombolDetail({ p }) {
    return (
        <Link
            href={`${URL_MEJA}/${p.id}`}
            aria-label={`Lihat detail pengajuan ${p.nomor}`}
            title="Lihat detail"
            className={aksiLihat}
        >
            <Eye className="h-4 w-4" aria-hidden="true" />
        </Link>
    );
}

// Tabel di layar lebar, daftar kartu di HP.
export default function TabelPengajuan({ pengajuan }) {
    return (
        <>
            <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-left text-xs">
                    <caption className="sr-only">Daftar pengajuan surat</caption>
                    <thead className="border-y border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                        <tr>
                            <th scope="col" className="px-4 py-2.5 font-semibold sm:px-5">No. Pengajuan</th>
                            <th scope="col" className="px-2.5 py-2.5 font-semibold">Pemohon</th>
                            <th scope="col" className="px-2.5 py-2.5 font-semibold">Jenis surat</th>
                            <th scope="col" className="px-2.5 py-2.5 font-semibold">Tgl. pengajuan</th>
                            <th scope="col" className="px-2.5 py-2.5 font-semibold">Status</th>
                            <th scope="col" className="px-2.5 py-2.5 font-semibold">Petugas</th>
                            <th scope="col" className="px-4 py-2.5 text-right font-semibold sm:px-5">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {pengajuan.map((p) => (
                            <tr key={p.id} className="transition-colors hover:bg-slate-50/80">
                                <td className="whitespace-nowrap px-4 py-2.5 font-mono text-[11px] font-semibold text-blue-600 sm:px-5">{p.nomor}</td>
                                <td className="px-2.5 py-2.5 font-semibold text-slate-900">{p.pemohon}</td>
                                <td className="px-2.5 py-2.5 text-slate-600">{p.jenis}</td>
                                <td className="whitespace-nowrap px-2.5 py-2.5 text-slate-500 tabular-nums">{tgl(p.tanggal)}</td>
                                <td className="px-2.5 py-2.5"><SuratStatusBadge status={p.status} /></td>
                                <td className="whitespace-nowrap px-2.5 py-2.5 text-slate-500">{petugasDari(p)}</td>
                                <td className="px-4 py-2.5 text-right sm:px-5"><TombolDetail p={p} /></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <ul className="divide-y divide-slate-100 border-t border-slate-200 md:hidden">
                {pengajuan.map((p) => (
                    <li key={p.id} className="space-y-2 p-3.5">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-[13px] font-semibold text-slate-900">{p.pemohon}</p>
                                <p className="font-mono text-[11px] font-medium text-blue-600">{p.nomor}</p>
                            </div>
                            <SuratStatusBadge status={p.status} />
                        </div>
                        <p className="text-xs text-slate-600">{p.jenis}</p>
                        <div className="flex items-end justify-between gap-3">
                            <dl className="grid min-w-0 flex-1 grid-cols-2 gap-2 text-[11px]">
                                <div><dt className="text-slate-400">Tgl. pengajuan</dt><dd className="mt-0.5 font-medium text-slate-800 tabular-nums">{tgl(p.tanggal)}</dd></div>
                                <div className="min-w-0"><dt className="text-slate-400">Petugas</dt><dd className="mt-0.5 truncate font-medium text-slate-800">{petugasDari(p)}</dd></div>
                            </dl>
                            <TombolDetail p={p} />
                        </div>
                    </li>
                ))}
            </ul>
        </>
    );
}
