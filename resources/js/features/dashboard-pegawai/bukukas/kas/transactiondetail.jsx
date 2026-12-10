import { FileText, Image as ImageIcon, Pencil, Trash2 } from 'lucide-react';
import { JenisBadge } from './kastable';
import { cariSektor, cariSumber } from '../../shared/bukukashitung';
import { rupiah, tanggalIndo, waktuIndo } from '../../shared/bukukasformat';
import { tombolSekunder } from '../../pengaduan/formkolom';

function Baris({ label, children }) {
    return (
        <div className="grid gap-0.5 sm:grid-cols-[150px_1fr] sm:gap-3">
            <dt className="text-xs font-semibold uppercase tracking-[0.05em] text-muted sm:pt-0.5">{label}</dt>
            <dd className="min-w-0 text-[14px] text-navy">{children}</dd>
        </div>
    );
}

// Isi dialog detail transaksi: data lengkap, lampiran (klik untuk pratinjau), dan riwayat perubahan.
export default function TransactionDetail({ trx, onPratinjau, onEdit, onHapus, onTutup }) {
    const masuk = trx.jenis === 'pemasukan';
    return (
        <div className="max-h-[72vh] space-y-5 overflow-y-auto pr-1">
            <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-sm font-semibold text-cta">{trx.id}</span>
                <JenisBadge jenis={trx.jenis} />
            </div>
            <p className={`text-3xl font-bold tracking-[-0.02em] ${masuk ? 'text-[#1D4ED8]' : 'text-[#C2410C]'}`}>{masuk ? '+ ' : '− '}{rupiah(trx.jumlah)}</p>

            <dl className="space-y-3 border-t border-line pt-4">
                <Baris label="Nama transaksi"><span className="font-semibold">{trx.nama}</span></Baris>
                <Baris label="Tanggal">{tanggalIndo(trx.tanggal)}</Baris>
                <Baris label="Kategori">{trx.kategori}</Baris>
                <Baris label="Sektor">{cariSektor(trx.sektor)?.nama ?? <span className="text-muted">Tidak berlaku (pemasukan)</span>}</Baris>
                <Baris label="Sumber dana">{cariSumber(trx.sumber)?.nama ?? '-'}</Baris>
                <Baris label="Keterangan"><span className="whitespace-pre-line leading-relaxed text-body">{trx.keterangan || 'Tidak ada keterangan.'}</span></Baris>
            </dl>

            <section aria-labelledby="judul-lampiran-trx" className="border-t border-line pt-4">
                <h3 id="judul-lampiran-trx" className="text-sm font-bold text-navy">Bukti transaksi</h3>
                {trx.lampiran.length === 0 ? (
                    <p className="mt-2 text-sm text-muted">Tidak ada lampiran.</p>
                ) : (
                    <ul className="mt-2 space-y-2">
                        {trx.lampiran.map((l) => {
                            const foto = l.tipe === 'foto';
                            const Ikon = foto ? ImageIcon : FileText;
                            return (
                                <li key={l.id}>
                                    <button type="button" onClick={() => onPratinjau(l)} className="flex w-full items-center gap-3 rounded-xl border border-line bg-surface p-3 text-left transition-colors hover:border-primary focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary">
                                        <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg ${foto ? 'bg-[#DBEAFE] text-[#1D4ED8]' : 'bg-[#FFEDD5] text-[#9A3412]'}`}><Ikon className="h-5 w-5" aria-hidden="true" /></span>
                                        <span className="min-w-0 flex-1"><span className="block truncate text-[13px] font-semibold text-navy">{l.nama}</span><span className="block text-xs text-muted">{foto ? 'Foto' : 'Dokumen'} · {l.ukuran} · klik untuk pratinjau</span></span>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                )}
                {trx.ket_lampiran && <p className="mt-2 text-[13px] text-body">Keterangan dokumen: {trx.ket_lampiran}</p>}
            </section>

            <section aria-labelledby="judul-riwayat-trx" className="border-t border-line pt-4">
                <h3 id="judul-riwayat-trx" className="text-sm font-bold text-navy">Riwayat perubahan</h3>
                <ol className="mt-3 space-y-3 border-l border-line pl-4">
                    {[...trx.riwayat].reverse().map((r) => (
                        <li key={r.id} className="relative">
                            <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-white" aria-hidden="true" />
                            <p className="text-[13px] font-semibold text-navy">{r.aksi}</p>
                            <p className="text-xs text-muted"><time dateTime={r.waktu}>{waktuIndo(r.waktu)}</time> · {r.oleh}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <div className="flex flex-wrap justify-end gap-2 border-t border-line pt-4">
                <button type="button" onClick={onTutup} className={tombolSekunder}>Tutup</button>
                <button type="button" onClick={onEdit} className={tombolSekunder}><Pencil className="h-4 w-4" aria-hidden="true" />Edit</button>
                <button type="button" onClick={onHapus} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#F3CBD1] bg-[#FDF3F4] px-5 text-sm font-semibold text-[#9B3A47] transition-colors hover:border-alert hover:bg-[#FBE9EC] focus:outline-none focus-visible:ring-[3px] focus-visible:ring-alert/40"><Trash2 className="h-4 w-4" aria-hidden="true" />Hapus</button>
            </div>
        </div>
    );
}
