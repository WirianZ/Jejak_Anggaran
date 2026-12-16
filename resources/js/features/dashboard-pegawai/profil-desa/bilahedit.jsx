import { Save, X } from 'lucide-react';

export default function BilahEdit({ ubah, memproses, onBatal, onSimpan }) {
    return (
        <div className="sticky bottom-4 z-10 flex flex-col gap-2.5 rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-xl shadow-slate-900/10 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <p className="text-xs font-medium text-slate-600 sm:text-[13px]" role="status">
                {ubah ? 'Perubahan belum disimpan.' : 'Mode edit aktif. Ubah data lalu simpan.'}
            </p>
            <div className="flex flex-col-reverse gap-2 sm:flex-row">
                <button
                    type="button"
                    onClick={onBatal}
                    className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:h-9 sm:w-auto"
                >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    Batalkan
                </button>
                <button
                    type="button"
                    disabled={memproses || !ubah}
                    onClick={onSimpan}
                    className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 active:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50 sm:h-9 sm:w-auto"
                >
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    {memproses ? 'Menyimpan…' : 'Simpan Perubahan'}
                </button>
            </div>
        </div>
    );
}
