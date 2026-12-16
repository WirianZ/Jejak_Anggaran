import { Lock } from 'lucide-react';
import Avatar from '../../../components/ui/avatar';

// Kepala dusun tampil sebagai kartu pengenal ringkas.
export default function KepalaDusun({ dusun }) {
    const k = dusun.kepala;
    return (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className={`px-4 py-2 text-[10.5px] font-bold uppercase tracking-wider text-white ${k ? 'bg-blue-600' : 'bg-slate-400'}`}>
                Kepala Dusun
            </div>
            <div className="space-y-3 p-4">
                {!k ? (
                    <span className="inline-flex items-center rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                        Belum ditetapkan
                    </span>
                ) : (
                    <>
                        <div className="flex items-center gap-3">
                            <Avatar nama={k.nama} foto={null} className="h-12 w-12 rounded-xl! text-sm ring-2 ring-blue-100 ring-offset-2 ring-offset-white" />
                            <div className="min-w-0">
                                <p className="truncate text-sm font-bold text-slate-900">{k.nama}</p>
                                <p className="text-xs text-slate-500">Kepala Dusun {dusun.nama}</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-3 text-xs">
                            <div className="min-w-0">
                                <p className="flex items-center gap-1 text-[10.5px] font-medium text-slate-400">
                                    <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                                    NIK
                                </p>
                                <p className="mt-0.5 truncate font-mono font-semibold text-slate-700">{k.nik}</p>
                            </div>
                            <div className="min-w-0">
                                <p className="text-[10.5px] font-medium text-slate-400">No. telepon</p>
                                <p className="mt-0.5 truncate font-mono font-semibold text-slate-700">{k.telepon}</p>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}
