import { Save, X } from 'lucide-react';
import { biru, putih } from '../jenis-surat/bagian';

export default function BilahEdit({ ubah, memproses, onBatal, onSimpan }) {
    return (
        <div className="sticky bottom-4 z-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#F0E3C4] bg-white/95 px-5 py-3 backdrop-blur shadow-[0_12px_32px_-12px_rgba(24,50,75,0.35)]">
            <p className="text-sm text-body" role="status">{ubah ? 'Perubahan belum disimpan.' : 'Mode edit aktif. Ubah data lalu simpan.'}</p>
            <div className="flex gap-3">
                <button type="button" onClick={onBatal} className={putih}><X className="h-4 w-4" />Batalkan</button>
                <button type="button" disabled={memproses || !ubah} onClick={onSimpan} className={biru}><Save className="h-4 w-4" />Simpan Perubahan</button>
            </div>
        </div>
    );
}