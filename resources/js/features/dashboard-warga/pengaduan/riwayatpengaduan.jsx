import { useState } from 'react';
import { ChevronDown, EyeOff, FileText, Image as ImageIcon, MessageSquare, Paperclip, ShieldAlert } from 'lucide-react';
import StatusBadge from '../../dashboard-pegawai/shared/pengaduanstatus';
import { tanggalIndo, waktuIndo } from '../../dashboard-pegawai/shared/pengaduanformat';

export default function RiwayatPengaduan({ daftar = [] }) {
    const [buka, setBuka] = useState(null);

    return (
        <section id="riwayat-pengaduan" aria-labelledby="judul-riwayat-pengaduan" className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-4 sm:mb-5">
                <div className="min-w-0">
                    <h2 id="judul-riwayat-pengaduan" className="text-base font-bold tracking-tight text-slate-900">
                        Riwayat Pengaduan Anda
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                        Pantau status penanganan dan tanggapan resmi dari perangkat desa.
                    </p>
                </div>
                <span className="inline-flex items-center rounded-full border border-blue-200/80 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 tabular-nums">
                    {daftar.length} laporan
                </span>
            </div>

            {daftar.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-6 text-center sm:p-10">
                    <p className="text-sm font-semibold text-slate-700">Belum ada pengaduan yang dikirim</p>
                    <p className="mt-1 text-xs text-slate-500">
                        Gunakan tombol <strong className="font-semibold text-slate-700">Buat Pengaduan</strong> di atas bila menemukan kendala pelayanan atau indikasi pungli.
                    </p>
                </div>
            ) : (
                <ul className="space-y-3">
                    {daftar.map((p) => {
                        const terbuka = buka === p.kode;
                        const balasan = p.komunikasi ?? [];
                        const lampiran = p.lampiran ?? [];
                        return (
                            <li key={p.kode} className="overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-slate-300">
                                <button
                                    type="button"
                                    aria-expanded={terbuka}
                                    onClick={() => setBuka(terbuka ? null : p.kode)}
                                    className="flex w-full items-start justify-between gap-3 p-3.5 text-left transition-colors hover:bg-slate-50/70 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-blue-500/30 sm:p-4"
                                >
                                    <div className="min-w-0 flex-1 space-y-1.5">
                                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                                            <span className="font-mono text-xs font-bold text-blue-600">{p.kode}</span>
                                            <StatusBadge status={p.status} />
                                            <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10.5px] font-semibold text-slate-600">
                                                {p.kategori}
                                            </span>
                                            {p.anonim && (
                                                <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 px-2 py-0.5 text-[10.5px] font-semibold text-slate-600">
                                                    <EyeOff className="h-3 w-3" aria-hidden="true" />
                                                    Anonim
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-sm font-bold leading-snug text-slate-900">{p.subjek}</p>
                                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
                                            <span>{tanggalIndo(p.tanggal)}</span>
                                            <span className="inline-flex items-center gap-1">
                                                <MessageSquare className="h-3 w-3 text-slate-400" aria-hidden="true" />
                                                {balasan.length} tanggapan
                                            </span>
                                            {lampiran.length > 0 && (
                                                <span className="inline-flex items-center gap-1">
                                                    <Paperclip className="h-3 w-3 text-slate-400" aria-hidden="true" />
                                                    {lampiran.length} bukti
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <ChevronDown className={`mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${terbuka ? 'rotate-180 text-blue-600' : ''}`} aria-hidden="true" />
                                </button>

                                {terbuka && (
                                    <div className="space-y-3.5 border-t border-slate-100 bg-slate-50/50 p-3.5 sm:p-4">
                                        <div>
                                            <p className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">Isi Laporan</p>
                                            <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-slate-700 sm:text-[13px]">{p.deskripsi}</p>
                                        </div>

                                        {lampiran.length > 0 && (
                                            <div>
                                                <p className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">Bukti Pendukung</p>
                                                <ul className="mt-1.5 flex flex-wrap gap-2">
                                                    {lampiran.map((l) => {
                                                        const Ikon = l.tipe === 'foto' ? ImageIcon : FileText;
                                                        return (
                                                            <li key={l.id || l.nama} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700">
                                                                <Ikon className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                                                                <span className="max-w-[180px] truncate font-medium">{l.nama}</span>
                                                                {l.ukuran && <span className="text-[10.5px] text-slate-400">{l.ukuran}</span>}
                                                            </li>
                                                        );
                                                    })}
                                                </ul>
                                            </div>
                                        )}

                                        {p.penolakan && (
                                            <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3.5">
                                                <p className="flex items-center gap-1.5 text-xs font-bold text-rose-800">
                                                    <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                                                    Laporan Ditolak — {p.penolakan.alasan}
                                                </p>
                                                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                                                    <strong className="font-semibold text-slate-900">Hasil pemeriksaan:</strong> {p.penolakan.hasil_pemeriksaan}
                                                </p>
                                                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                                                    <strong className="font-semibold text-slate-900">Catatan:</strong> {p.penolakan.catatan_warga}
                                                </p>
                                                <p className="mt-1.5 text-[11px] text-rose-700/80">
                                                    {tanggalIndo(p.penolakan.tanggal)} · {p.penolakan.pegawai}
                                                </p>
                                            </div>
                                        )}

                                        <div>
                                            <p className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">Tanggapan Pegawai</p>
                                            {balasan.length === 0 ? (
                                                <p className="mt-1 text-xs text-slate-500">Belum ada tanggapan dari perangkat desa.</p>
                                            ) : (
                                                <ul className="mt-2 space-y-2">
                                                    {balasan.map((k) => (
                                                        <li key={k.id} className="rounded-xl border border-blue-200/70 bg-white px-3.5 py-2.5">
                                                            <p className="text-xs font-semibold text-slate-900">
                                                                {k.nama} <span className="font-normal text-slate-400">· {k.dari === 'pegawai' ? 'Pegawai Desa' : 'Pelapor'}</span>
                                                            </p>
                                                            <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-slate-700">{k.isi}</p>
                                                            {k.waktu && <p className="mt-1 text-[10.5px] text-slate-400">{waktuIndo(k.waktu)}</p>}
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </li>
                        );
                    })}
                </ul>
            )}
        </section>
    );
}
