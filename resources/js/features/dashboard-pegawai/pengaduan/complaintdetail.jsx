import { useEffect, useRef } from 'react';
import { Archive, ArchiveRestore, ArrowLeft, Calendar, FileText, Image as ImageIcon, Info, Lock, MessageSquare, Paperclip, ShieldAlert, User } from 'lucide-react';
import StatusBadge, { BISA_ARSIP, BISA_TOLAK, TRANSISI } from '../shared/pengaduanstatus';
import { samarkan, tanggalIndo, waktuIndo } from '../shared/pengaduanformat';
import ComplaintTimeline from './complainttimeline';
import { tombolSekunder, tombolUtama } from './formkolom';

const kartu = 'rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5';
const judulKartu = 'text-sm font-bold tracking-tight text-slate-900';

function Identitas({ pelapor }) {
    return (
        <section aria-labelledby="judul-pelapor" className={kartu}>
            <h3 id="judul-pelapor" className={judulKartu}>Identitas pelapor</h3>
            {pelapor.anonim ? (
                <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 text-xs leading-relaxed text-slate-600">
                    <Lock className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                    <p>Pelapor memilih <strong className="font-semibold text-slate-900">anonim</strong>. Identitasnya tidak ditampilkan. Tanggapan dapat dibaca pelapor lewat kode pengaduan.</p>
                </div>
            ) : (
                <dl className="mt-3 space-y-2.5 text-xs">
                    <div className="flex items-center gap-2"><User className="h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" /><dt className="sr-only">Nama</dt><dd className="text-[13px] font-semibold text-slate-900">{pelapor.nama}</dd></div>
                    <div className="flex gap-2 rounded-lg bg-slate-50/80 px-2.5 py-1.5"><dt className="w-9 shrink-0 font-semibold text-slate-400">NIK</dt><dd className="font-mono font-medium text-slate-700">{samarkan(pelapor.nik)}</dd></div>
                    <div className="flex gap-2 rounded-lg bg-slate-50/80 px-2.5 py-1.5"><dt className="w-9 shrink-0 font-semibold text-slate-400">HP</dt><dd className="font-mono font-medium text-slate-700">{samarkan(pelapor.hp)}</dd></div>
                </dl>
            )}
            <p className="mt-3 text-[11px] text-slate-400">Data pribadi disamarkan di layar untuk menjaga keamanan pelapor.</p>
        </section>
    );
}

function Lampiran({ lampiran }) {
    return (
        <section aria-labelledby="judul-lampiran" className={kartu}>
            <h3 id="judul-lampiran" className={`${judulKartu} flex items-center gap-2 border-b border-slate-100 pb-3`}>
                <Paperclip className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <span>Lampiran ({lampiran.length})</span>
            </h3>
            {lampiran.length === 0 ? (
                <p className="mt-3 text-xs text-slate-500">Pelapor tidak melampirkan foto atau dokumen.</p>
            ) : (
                <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                    {lampiran.map((l) => {
                        const foto = l.tipe === 'foto';
                        const Ikon = foto ? ImageIcon : FileText;
                        const isi = (
                            <>
                                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg border ${foto ? 'border-blue-200/70 bg-blue-50 text-blue-600' : 'border-orange-200/70 bg-orange-50 text-orange-600'}`}>
                                    <Ikon className="h-4 w-4" aria-hidden="true" />
                                </span>
                                <span className="min-w-0">
                                    <span className="block truncate text-xs font-semibold text-slate-900">{l.nama}</span>
                                    <span className="block text-[11px] text-slate-500">{foto ? 'Foto' : 'Dokumen'}{l.ukuran ? ` · ${l.ukuran}` : ''}</span>
                                </span>
                            </>
                        );
                        return (
                            <li key={l.id || l.nama}>
                                {l.url ? (
                                    <a href={l.url} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 transition-colors hover:border-blue-200 hover:bg-blue-50/40 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30">
                                        {isi}
                                    </a>
                                ) : (
                                    <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
                                        {isi}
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

function Komunikasi({ komunikasi }) {
    return (
        <section aria-labelledby="judul-komunikasi" className={kartu}>
            <h3 id="judul-komunikasi" className={`${judulKartu} flex items-center gap-2 border-b border-slate-100 pb-3`}>
                <MessageSquare className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <span>Riwayat komunikasi</span>
            </h3>
            {komunikasi.length === 0 ? (
                <p className="mt-3 text-xs text-slate-500">Belum ada percakapan dengan pelapor.</p>
            ) : (
                <ul className="mt-4 space-y-3">
                    {komunikasi.map((k) => {
                        const pegawai = k.dari === 'pegawai';
                        return (
                            <li key={k.id} className={`flex ${pegawai ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[88%] rounded-2xl border px-3.5 py-2.5 sm:px-4 sm:py-3 ${pegawai ? 'rounded-tr-md border-blue-200/70 bg-blue-50/70' : 'rounded-tl-md border-slate-200/80 bg-slate-50/80'}`}>
                                    <p className="text-xs font-semibold text-slate-900">{k.nama} <span className="font-normal text-slate-500">· {pegawai ? 'Pegawai' : 'Pelapor'}</span></p>
                                    <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-slate-700 sm:text-[13px]">{k.isi}</p>
                                    <p className="mt-1.5 text-[10.5px] text-slate-400"><time dateTime={k.waktu}>{waktuIndo(k.waktu)}</time></p>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}
        </section>
    );
}

function Penolakan({ p }) {
    return (
        <section aria-labelledby="judul-penolakan" className="rounded-2xl border border-rose-200 bg-rose-50/60 p-4 shadow-sm sm:p-5">
            <h3 id="judul-penolakan" className="text-sm font-bold text-rose-900">Laporan ditolak</h3>
            <dl className="mt-3 space-y-3 text-xs">
                <div><dt className="text-[10.5px] font-bold uppercase tracking-wider text-rose-700/80">Alasan</dt><dd className="mt-0.5 text-[13px] font-semibold text-slate-900">{p.alasan}</dd></div>
                <div><dt className="text-[10.5px] font-bold uppercase tracking-wider text-rose-700/80">Hasil pemeriksaan</dt><dd className="mt-0.5 leading-relaxed text-slate-700">{p.hasil_pemeriksaan}</dd></div>
                <div><dt className="text-[10.5px] font-bold uppercase tracking-wider text-rose-700/80">Catatan untuk warga</dt><dd className="mt-0.5 leading-relaxed text-slate-700">{p.catatan_warga}</dd></div>
                <div className="flex flex-wrap gap-x-6 gap-y-1 text-[11px] text-rose-800/80"><span>Tanggal: {tanggalIndo(p.tanggal)}</span><span>Pegawai: {p.pegawai}</span></div>
            </dl>
            <p className="mt-3 text-[11px] text-rose-700/80">Alasan dan hasil pemeriksaan ini dapat dilihat pelapor di Dashboard Warga.</p>
        </section>
    );
}

// Detail satu laporan. Isi asli laporan hanya dibaca; pegawai hanya bisa menanggapi, memperbarui status,
// menolak (dengan alasan), mengarsipkan, atau memulihkan dari arsip. Tidak ada aksi hapus.
export default function ComplaintDetail({ pengaduan: p, onKembali, onTanggapi, onTolak, onArsip, onPulihkan }) {
    const judul = useRef(null);
    useEffect(() => {
        judul.current?.focus();
        window.scrollTo?.({ top: 0 });
    }, [p.kode]);

    const final = TRANSISI[p.status].length === 0;
    const bisaTolak = !p.diarsipkan && BISA_TOLAK.includes(p.status);
    const bisaArsip = !p.diarsipkan && BISA_ARSIP.includes(p.status);
    const aksenStatus = p.status === 'ditolak' ? 'border-l-rose-500' : p.status === 'selesai' ? 'border-l-emerald-500' : 'border-l-blue-600';

    const petunjukTolak = p.diarsipkan || final ? null : p.status === 'baru' ? 'Mulai penyelidikan (ubah status ke Sedang Diselidiki) sebelum menolak.' : 'Laporan sudah dinyatakan valid, sehingga tidak dapat ditolak.';

    return (
        <div className="space-y-4 sm:space-y-5">
            <button
                type="button"
                onClick={onKembali}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30"
            >
                <ArrowLeft className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                Kembali ke daftar {p.diarsipkan ? 'arsip' : 'aktif'}
            </button>

            {p.diarsipkan && (
                <div role="note" className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 text-xs leading-relaxed text-slate-600 shadow-2xs">
                    <Archive className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                    <p>Laporan ini berada di <strong className="font-semibold text-slate-900">arsip</strong>. Datanya tetap tersimpan lengkap dan pelapor masih dapat melacaknya dengan kode pengaduan.</p>
                </div>
            )}

            <header className={`${kartu} border-l-[3px] ${aksenStatus}`}>
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-blue-600">{p.kode}</span>
                    <StatusBadge status={p.status} />
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">{p.kategori}</span>
                </div>
                <h2 ref={judul} tabIndex={-1} className="mt-2.5 text-lg font-extrabold leading-snug tracking-tight text-slate-900 focus:outline-none sm:text-xl">{p.subjek}</h2>
                <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />Dilaporkan {tanggalIndo(p.tanggal)}</span>
                    <span>Ditangani oleh: <span className="font-semibold text-slate-700">{p.ditangani_oleh ?? 'Belum ada'}</span></span>
                </p>
            </header>

            <div className="grid gap-4 sm:gap-5 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_340px]">
                <div className="min-w-0 space-y-4 sm:space-y-5">
                    {p.penolakan && <Penolakan p={p.penolakan} />}

                    <section aria-labelledby="judul-isi" className={kartu}>
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                            <h3 id="judul-isi" className={judulKartu}>Isi laporan</h3>
                            <span className="inline-flex items-center gap-1 text-[11px] text-slate-400"><Lock className="h-3 w-3" aria-hidden="true" />Hanya dibaca</span>
                        </div>
                        <p className="mt-3.5 whitespace-pre-line text-xs leading-relaxed text-slate-700 sm:text-[13.5px]">{p.deskripsi}</p>
                    </section>

                    <Lampiran lampiran={p.lampiran} />
                    <Komunikasi komunikasi={p.komunikasi} />
                </div>

                <div className="min-w-0 space-y-4 sm:space-y-5">
                    <section aria-labelledby="judul-tindakan" className={kartu}>
                        <h3 id="judul-tindakan" className={`${judulKartu} flex items-center gap-2 border-b border-slate-100 pb-3`}>
                            <ShieldAlert className="h-4 w-4 text-blue-600" aria-hidden="true" />
                            <span>Penanganan</span>
                        </h3>
                        <div className="mt-3.5 space-y-2.5">
                            {!p.diarsipkan && !final && (
                                <button type="button" onClick={onTanggapi} className={`${tombolUtama} w-full`}>
                                    <MessageSquare className="h-4 w-4" aria-hidden="true" />Beri Tanggapan
                                </button>
                            )}

                            {!p.diarsipkan && !final && (
                                <>
                                    <button
                                        type="button"
                                        onClick={onTolak}
                                        disabled={!bisaTolak}
                                        className="inline-flex h-11 w-full items-center justify-center rounded-xl border border-rose-200 bg-rose-50 px-5 text-xs font-semibold text-rose-700 transition-colors hover:border-rose-300 hover:bg-rose-100 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-rose-500/30 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-rose-200 disabled:hover:bg-rose-50 sm:h-10 sm:text-[13px]"
                                    >
                                        Tolak Laporan
                                    </button>
                                    {petunjukTolak && <p className="flex items-start gap-1.5 text-[11px] leading-snug text-slate-500"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />{petunjukTolak}</p>}
                                </>
                            )}

                            {bisaArsip && (
                                <button type="button" onClick={onArsip} className={`${tombolSekunder} w-full`}>
                                    <Archive className="h-4 w-4" aria-hidden="true" />Arsipkan
                                </button>
                            )}
                            {p.diarsipkan && (
                                <button type="button" onClick={onPulihkan} className={`${tombolSekunder} w-full`}>
                                    <ArchiveRestore className="h-4 w-4" aria-hidden="true" />Pulihkan ke Daftar Aktif
                                </button>
                            )}
                            {final && !p.diarsipkan && <p className="text-[11px] leading-snug text-slate-500">Status sudah final. Laporan dapat diarsipkan dari daftar aktif.</p>}
                        </div>
                        <p className="mt-4 border-t border-slate-100 pt-3 text-[11px] leading-relaxed text-slate-400">Pegawai hanya dapat menanggapi dan memperbarui status. Isi laporan warga tidak dapat diubah atau dihapus.</p>
                    </section>

                    <Identitas pelapor={p.pelapor} />

                    <section aria-labelledby="judul-timeline" className={kartu}>
                        <h3 id="judul-timeline" className={`${judulKartu} mb-3.5 border-b border-slate-100 pb-3`}>Timeline penanganan</h3>
                        <ComplaintTimeline riwayat={p.riwayat} />
                    </section>
                </div>
            </div>
        </div>
    );
}
