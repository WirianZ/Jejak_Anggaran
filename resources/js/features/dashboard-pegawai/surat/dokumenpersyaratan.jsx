import { useState } from 'react';
import { CheckCircle2, Circle, Eye, FileImage, FileText, FileWarning, Paperclip } from 'lucide-react';
import Dialog from '../../../components/ui/dialog';
import { Kartu } from './kartu';
import { tombolKecil } from './gaya';

const ikonBerkas = (nama = '') =>
    /\.(png|jpe?g|webp|gif)$/i.test(nama) ? FileImage : /\.pdf$/i.test(nama) ? FileText : Paperclip;

function TombolTandai({ sudah, onClick, besar }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={sudah}
            className={`${besar ? 'h-10 px-4 text-sm' : tombolKecil} inline-flex items-center gap-1.5 rounded-lg border font-semibold transition-colors focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary ${
                sudah ? 'border-[#A6E5C0] bg-[#ECFDF3] text-[#166534]' : 'border-edge bg-white text-navy hover:border-primary hover:bg-surface'
            }`}
        >
            {sudah ? <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> : <Circle className="h-4 w-4" aria-hidden="true" />}
            {sudah ? 'Sesuai' : 'Tandai sesuai'}
        </button>
    );
}

// Isi pratinjau. Memakai `url` berkas bila server menyediakannya; bila belum, tampil tempat kosong yang jelas.
function Pratinjau({ l }) {
    const gambar = /\.(png|jpe?g|webp|gif)$/i.test(l.nama ?? '');
    if (l.url && gambar) {
        return <img src={l.url} alt={`Pratinjau ${l.nama}`} className="mx-auto max-h-[65vh] rounded-xl border border-line object-contain" />;
    }
    if (l.url) {
        return <iframe src={l.url} title={`Pratinjau ${l.nama}`} className="h-[65vh] w-full rounded-xl border border-line" />;
    }
    return (
        <div className="grid min-h-60 place-items-center rounded-xl border border-dashed border-edge bg-surface px-6 py-10 text-center">
            <div>
                <FileWarning className="mx-auto h-9 w-9 text-[#7C8CA0]" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold text-navy">Pratinjau berkas belum tersedia</p>
                <p className="mx-auto mt-1 max-w-sm text-[13px] leading-relaxed text-muted">
                    Server belum mengirim alamat berkas ini. Setelah tersambung, gambar atau PDF akan tampil di sini.
                </p>
            </div>
        </div>
    );
}

// Daftar dokumen persyaratan dengan pratinjau dan penandaan "sesuai".
// Penandaan hanya membantu pemeriksaan di layar (belum disimpan ke server).
export default function DokumenPersyaratan({ lampiran, diperiksa, onTandai }) {
    const [lihat, setLihat] = useState(null);
    const sudah = lampiran.filter((l) => diperiksa.has(l.id)).length;
    const persen = lampiran.length ? Math.round((sudah / lampiran.length) * 100) : 0;

    return (
        <Kartu
            judul="Dokumen persyaratan"
            keterangan={lampiran.length ? `${sudah} dari ${lampiran.length} dokumen ditandai sesuai` : undefined}
        >
            {lampiran.length ? (
                <>
                    <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-line" role="progressbar" aria-label="Kemajuan pemeriksaan dokumen" aria-valuemin={0} aria-valuemax={100} aria-valuenow={persen}>
                        <div className="h-full rounded-full bg-cta transition-all" style={{ width: `${persen}%` }} />
                    </div>

                    <ul className="divide-y divide-line rounded-xl border border-line">
                        {lampiran.map((l) => {
                            const Ikon = ikonBerkas(l.nama);
                            return (
                                <li key={l.id} className="flex flex-wrap items-center gap-3 px-4 py-3 text-sm">
                                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-soft text-primary-dark">
                                        <Ikon className="h-5 w-5" aria-hidden="true" />
                                    </span>
                                    <div className="min-w-0 flex-1 basis-40">
                                        <p className="truncate font-medium text-navy">{l.nama}</p>
                                        <p className="text-xs uppercase text-muted">{l.jenis}</p>
                                    </div>
                                    <div className="flex shrink-0 items-center gap-2">
                                        <button type="button" onClick={() => setLihat(l)} className={tombolKecil}>
                                            <Eye className="h-4 w-4" aria-hidden="true" />
                                            Pratinjau<span className="sr-only"> {l.nama}</span>
                                        </button>
                                        <TombolTandai sudah={diperiksa.has(l.id)} onClick={() => onTandai(l.id)} />
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </>
            ) : (
                <p className="rounded-xl bg-surface px-4 py-3 text-[13px] leading-relaxed text-muted">
                    Belum ada dokumen. Berkas seperti KTP dan KK akan tampil di sini setelah warga mengunggahnya.
                </p>
            )}

            <Dialog open={!!lihat} onClose={() => setLihat(null)} judul={lihat?.nama ?? ''} lebar="max-w-3xl">
                {lihat && (
                    <div className="space-y-4">
                        <Pratinjau l={lihat} />
                        <div className="flex justify-end">
                            <TombolTandai besar sudah={diperiksa.has(lihat.id)} onClick={() => onTandai(lihat.id)} />
                        </div>
                    </div>
                )}
            </Dialog>
        </Kartu>
    );
}
