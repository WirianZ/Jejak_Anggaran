import { Lock, User } from 'lucide-react';
import { kartu } from '../jenis-surat/bagian';
import { ikonKotak, lencanaKuning } from './konstanta';

export default function KepalaDusun({ dusun }) {
    const k = dusun.kepala;
    return (
        <section className={`${kartu} space-y-3`}>
            <div className="flex items-center gap-3">
                <span className={ikonKotak}><User className="h-5 w-5" aria-hidden="true" /></span>
                <h2 className="font-bold text-navy">Kepala Dusun</h2>
            </div>
            {!k ? <span className={lencanaKuning}>Belum ditetapkan</span> : (
                <>
                    <div><p className="font-bold text-navy">{k.nama}</p><p className="text-xs text-muted">Kepala Dusun {dusun.nama}</p></div>
                    <div className="grid grid-cols-2 gap-3 border-t border-line pt-3 text-sm">
                        <div><p className="flex items-center gap-1 text-xs text-muted"><Lock className="h-3 w-3" aria-hidden="true" />NIK (disamarkan)</p><p className="text-body">{k.nik}</p></div>
                        <div><p className="text-xs text-muted">Nomor telepon</p><p className="text-body">{k.telepon}</p></div>
                    </div>
                </>
            )}
        </section>
    );
}