import { CalendarDays, FileText, Image as Gambar, MapPin, ShieldCheck, UserRound } from 'lucide-react';
import { AuditStatusBadge } from './proyekstatus';
import AuditReply from './auditreply';
import { namaPelapor } from './auditcard';
import { tanggalIndo, waktuIndo } from './proyekformat';

function Info({ ikon: Ikon, children }) {
    return (
        <li className="flex items-center gap-2 text-[13px] text-body">
            <Ikon className="h-4 w-4 shrink-0 text-cta" aria-hidden="true" />
            {children}
        </li>
    );
}

// Isi drawer: detail satu laporan, lampiran, riwayat tanggapan, dan form tanggapan.
// Identitas pelapor disamarkan; NIK, nomor telepon, dan alamat pelapor tidak ditampilkan sama sekali.
export default function AuditDetail({ laporan: a, onTanggapi }) {
    return (
        <div className="space-y-6">
            <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                    <AuditStatusBadge status={a.status} />
                    <span className="rounded-full bg-soft px-2.5 py-1 text-xs font-semibold text-cta">{a.kategori}</span>
                </div>
                <ul className="space-y-1.5">
                    <Info ikon={UserRound}>Dilaporkan oleh <strong className="font-semibold text-navy">{namaPelapor(a.pelapor)}</strong></Info>
                    <Info ikon={CalendarDays}>{tanggalIndo(a.tanggal)}</Info>
                    {a.lokasi && <Info ikon={MapPin}>{a.lokasi}</Info>}
                </ul>
                <p className="flex items-start gap-2 rounded-xl bg-surface px-3.5 py-2.5 text-xs leading-relaxed text-muted">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cta" aria-hidden="true" />
                    Identitas pelapor disamarkan untuk melindungi privasi. Pengungkapan identitas hanya lewat prosedur resmi.
                </p>
            </div>

            <section aria-labelledby="isi-laporan">
                <h3 id="isi-laporan" className="text-sm font-bold text-navy">Isi laporan</h3>
                <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-body">{a.isi}</p>
            </section>

            <section aria-labelledby="lampiran-laporan">
                <h3 id="lampiran-laporan" className="text-sm font-bold text-navy">Lampiran</h3>
                {a.lampiran.length === 0 ? (
                    <p className="mt-1.5 text-sm text-muted">Tidak ada lampiran.</p>
                ) : (
                    <ul className="mt-2 space-y-2">
                        {a.lampiran.map((l) => {
                            const Ikon = l.jenis === 'foto' ? Gambar : FileText;
                            return (
                                <li key={l.nama} className="flex items-center gap-3 rounded-xl border border-line px-3 py-2.5 text-sm">
                                    <Ikon className="h-4 w-4 shrink-0 text-cta" aria-hidden="true" />
                                    <a href={l.url} target="_blank" rel="noreferrer" className="min-w-0 flex-1 truncate font-medium text-cta underline">{l.nama}</a>
                                    <span className="text-xs capitalize text-muted">{l.jenis}</span>
                                </li>
                            );
                        })}
                    </ul>
                )}
            </section>

            <section aria-labelledby="riwayat-tanggapan">
                <h3 id="riwayat-tanggapan" className="text-sm font-bold text-navy">Riwayat tanggapan</h3>
                {a.tanggapan.length === 0 ? (
                    <p className="mt-1.5 text-sm text-muted">Belum ada tanggapan.</p>
                ) : (
                    <ol className="mt-3 space-y-3">
                        {a.tanggapan.map((t) =>
                            t.jenis === 'status' ? (
                                <li key={t.id} className="text-center text-xs text-muted">{t.isi} · {waktuIndo(t.waktu)}</li>
                            ) : (
                                <li key={t.id} className="rounded-xl border border-line bg-surface p-3.5">
                                    <p className="text-sm leading-relaxed text-navy">{t.isi}</p>
                                    <p className="mt-1.5 text-xs text-muted">{t.oleh} · <time dateTime={t.waktu}>{waktuIndo(t.waktu)}</time></p>
                                </li>
                            ),
                        )}
                    </ol>
                )}
            </section>

            <section aria-labelledby="form-tanggapan" className="border-t border-line pt-5">
                <h3 id="form-tanggapan" className="mb-3 text-sm font-bold text-navy">Beri tanggapan</h3>
                <AuditReply key={`${a.id}-${a.status}`} laporan={a} onKirim={onTanggapi} />
            </section>
        </div>
    );
}
