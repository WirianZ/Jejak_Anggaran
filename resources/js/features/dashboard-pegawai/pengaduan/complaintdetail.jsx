import { useEffect, useRef } from 'react';
import { Archive, ArchiveRestore, ArrowLeft, Calendar, FileText, Image as ImageIcon, Info, Lock, MessageSquare, Paperclip, ShieldAlert, User } from 'lucide-react';
import StatusBadge, { BISA_ARSIP, BISA_TOLAK, TRANSISI } from '../shared/pengaduanstatus';
import { samarkan, tanggalIndo, waktuIndo } from '../shared/pengaduanformat';
import ComplaintTimeline from './complainttimeline';
import { tombolSekunder, tombolUtama } from './formkolom';

const kartu = 'rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6';
const judulKartu = 'text-sm font-bold text-navy';

function Identitas({ pelapor }) {
    return (
        <section aria-labelledby="judul-pelapor" className={kartu}>
            <h3 id="judul-pelapor" className={judulKartu}>Identitas pelapor</h3>
            {pelapor.anonim ? (
                <div className="mt-3 flex items-start gap-3 rounded-xl bg-surface p-3.5 text-[13px] leading-relaxed text-body">
                    <Lock className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                    <p>Pelapor memilih <strong className="text-navy">anonim</strong>. Identitasnya tidak ditampilkan. Tanggapan dapat dibaca pelapor lewat kode pengaduan.</p>
                </div>
            ) : (
                <dl className="mt-3 space-y-2.5 text-[13px]">
                    <div className="flex items-center gap-2"><User className="h-4 w-4 shrink-0 text-[#7C8CA0]" aria-hidden="true" /><dt className="sr-only">Nama</dt><dd className="font-semibold text-navy">{pelapor.nama}</dd></div>
                    <div className="flex gap-2"><dt className="w-10 shrink-0 text-muted">NIK</dt><dd className="font-mono text-body">{samarkan(pelapor.nik)}</dd></div>
                    <div className="flex gap-2"><dt className="w-10 shrink-0 text-muted">HP</dt><dd className="font-mono text-body">{samarkan(pelapor.hp)}</dd></div>
                </dl>
            )}
            <p className="mt-3 text-xs text-muted">Data pribadi disamarkan di layar untuk menjaga keamanan pelapor.</p>
        </section>
    );
}

function Lampiran({ lampiran }) {
    return (
        <section aria-labelledby="judul-lampiran" className={kartu}>
            <h3 id="judul-lampiran" className={`${judulKartu} flex items-center gap-2`}><Paperclip className="h-4 w-4" aria-hidden="true" />Lampiran ({lampiran.length})</h3>
            {lampiran.length === 0 ? (
                <p className="mt-3 text-sm text-muted">Pelapor tidak melampirkan foto atau dokumen.</p>
            ) : (
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {lampiran.map((l) => {
                        const foto = l.tipe === 'foto';
                        const Ikon = foto ? ImageIcon : FileText;
                        return (
                            <li key={l.id} className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3">
                                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg ${foto ? 'bg-[#DBEAFE] text-[#1D4ED8]' : 'bg-[#FFEDD5] text-[#9A3412]'}`}><Ikon className="h-5 w-5" aria-hidden="true" /></span>
                                <span className="min-w-0">
                                    <span className="block truncate text-[13px] font-semibold text-navy">{l.nama}</span>
                                    <span className="block text-xs text-muted">{foto ? 'Foto' : 'Dokumen'} · {l.ukuran}</span>
                                </span>
                            </li>
                        );
                    })}
                </ul>
            )}
            {/* TODO(backend): tautan pratinjau/unduh lampiran dari penyimpanan server. */}
        </section>
    );
}

function Komunikasi({ komunikasi }) {
    return (
        <section aria-labelledby="judul-komunikasi" className={kartu}>
            <h3 id="judul-komunikasi" className={`${judulKartu} flex items-center gap-2`}><MessageSquare className="h-4 w-4" aria-hidden="true" />Riwayat komunikasi</h3>
            {komunikasi.length === 0 ? (
                <p className="mt-3 text-sm text-muted">Belum ada percakapan dengan pelapor.</p>
            ) : (
                <ul className="mt-4 space-y-3">
                    {komunikasi.map((k) => {
                        const pegawai = k.dari === 'pegawai';
                        return (
                            <li key={k.id} className={`flex ${pegawai ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[88%] rounded-2xl px-4 py-3 ${pegawai ? 'rounded-tr-md bg-soft' : 'rounded-tl-md bg-surface ring-1 ring-line'}`}>
                                    <p className="text-xs font-semibold text-navy">{k.nama} <span className="font-normal text-muted">· {pegawai ? 'Pegawai' : 'Pelapor'}</span></p>
                                    <p className="mt-1 whitespace-pre-line text-[13px] leading-relaxed text-body">{k.isi}</p>
                                    <p className="mt-1.5 text-[11px] text-muted"><time dateTime={k.waktu}>{waktuIndo(k.waktu)}</time></p>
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
        <section aria-labelledby="judul-penolakan" className="rounded-2xl border border-[#F3CBD1] bg-[#FDF3F4] p-5 sm:p-6">
            <h3 id="judul-penolakan" className="text-sm font-bold text-[#9B3A47]">Laporan ditolak</h3>
            <dl className="mt-3 space-y-3 text-[13px]">
                <div><dt className="text-xs font-semibold uppercase tracking-[0.05em] text-muted">Alasan</dt><dd className="mt-0.5 font-semibold text-navy">{p.alasan}</dd></div>
                <div><dt className="text-xs font-semibold uppercase tracking-[0.05em] text-muted">Hasil pemeriksaan</dt><dd className="mt-0.5 leading-relaxed text-body">{p.hasil_pemeriksaan}</dd></div>
                <div><dt className="text-xs font-semibold uppercase tracking-[0.05em] text-muted">Catatan untuk warga</dt><dd className="mt-0.5 leading-relaxed text-body">{p.catatan_warga}</dd></div>
                <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-muted"><span>Tanggal: {tanggalIndo(p.tanggal)}</span><span>Pegawai: {p.pegawai}</span></div>
            </dl>
            <p className="mt-3 text-xs text-muted">Alasan dan hasil pemeriksaan ini dapat dilihat pelapor di Dashboard Warga.</p>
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

    const petunjukTolak = p.diarsipkan || final ? null : p.status === 'baru' ? 'Mulai penyelidikan (ubah status ke Sedang Diselidiki) sebelum menolak.' : 'Laporan sudah dinyatakan valid, sehingga tidak dapat ditolak.';

    return (
        <div className="space-y-5">
            <button type="button" onClick={onKembali} className="inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-cta hover:underline focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Kembali ke daftar {p.diarsipkan ? 'arsip' : 'aktif'}
            </button>

            {p.diarsipkan && (
                <div role="note" className="flex items-start gap-3 rounded-xl border border-line bg-white p-4 text-[13px] leading-relaxed text-body">
                    <Archive className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                    <p>Laporan ini berada di <strong className="text-navy">arsip</strong>. Datanya tetap tersimpan lengkap dan pelapor masih dapat melacaknya dengan kode pengaduan.</p>
                </div>
            )}

            <header className={kartu}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="font-mono text-sm font-semibold text-cta">{p.kode}</span>
                    <StatusBadge status={p.status} />
                    <span className="rounded-full bg-surface px-2.5 py-1 text-xs font-semibold text-body ring-1 ring-line">{p.kategori}</span>
                </div>
                <h2 ref={judul} tabIndex={-1} className="mt-3 text-xl font-bold leading-snug tracking-[-0.01em] text-navy focus:outline-none">{p.subjek}</h2>
                <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-muted">
                    <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4" aria-hidden="true" />Dilaporkan {tanggalIndo(p.tanggal)}</span>
                    <span>Ditangani oleh: <span className="font-semibold text-body">{p.ditangani_oleh ?? 'Belum ada'}</span></span>
                </p>
            </header>

            <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
                <div className="min-w-0 space-y-5">
                    {p.penolakan && <Penolakan p={p.penolakan} />}

                    <section aria-labelledby="judul-isi" className={kartu}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 id="judul-isi" className={judulKartu}>Isi laporan</h3>
                            <span className="inline-flex items-center gap-1 text-xs text-muted"><Lock className="h-3.5 w-3.5" aria-hidden="true" />Hanya dibaca, tidak dapat diubah pegawai</span>
                        </div>
                        <p className="mt-3 whitespace-pre-line text-[14px] leading-relaxed text-body">{p.deskripsi}</p>
                    </section>

                    <Lampiran lampiran={p.lampiran} />
                    <Komunikasi komunikasi={p.komunikasi} />
                </div>

                <div className="min-w-0 space-y-5">
                    <section aria-labelledby="judul-tindakan" className={kartu}>
                        <h3 id="judul-tindakan" className={`${judulKartu} flex items-center gap-2`}><ShieldAlert className="h-4 w-4" aria-hidden="true" />Penanganan</h3>
                        <div className="mt-4 space-y-2.5">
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
                                        className="inline-flex h-11 w-full items-center justify-center rounded-xl border border-[#F3CBD1] bg-[#FDF3F4] px-5 text-sm font-semibold text-[#9B3A47] transition-colors hover:border-alert hover:bg-[#FBE9EC] focus:outline-none focus-visible:ring-[3px] focus-visible:ring-alert/40 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-[#F3CBD1] disabled:hover:bg-[#FDF3F4]"
                                    >
                                        Tolak Laporan
                                    </button>
                                    {petunjukTolak && <p className="flex items-start gap-1.5 text-xs leading-snug text-muted"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />{petunjukTolak}</p>}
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
                            {final && !p.diarsipkan && <p className="text-xs leading-snug text-muted">Status sudah final. Laporan dapat diarsipkan dari daftar aktif.</p>}
                        </div>
                        <p className="mt-4 border-t border-line pt-3 text-xs leading-relaxed text-muted">Pegawai hanya dapat menanggapi dan memperbarui status. Isi laporan warga tidak dapat diubah atau dihapus.</p>
                    </section>

                    <Identitas pelapor={p.pelapor} />

                    <section aria-labelledby="judul-timeline" className={kartu}>
                        <h3 id="judul-timeline" className={`${judulKartu} mb-4`}>Timeline penanganan</h3>
                        <ComplaintTimeline riwayat={p.riwayat} />
                    </section>
                </div>
            </div>
        </div>
    );
}
