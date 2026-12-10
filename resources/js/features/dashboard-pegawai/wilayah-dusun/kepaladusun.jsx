import { Lock } from 'lucide-react';
import Avatar from '../../../components/ui/avatar';
import { lencanaKuning, panel } from './konstanta';

// Kepala dusun tampil sebagai kartu pengenal kecil, senada dengan kartu di halaman Master User.
export default function KepalaDusun({ dusun }) {
    const k = dusun.kepala;
    return (
        <section className={`${panel} overflow-hidden`}>
            <div className={`px-5 py-2 text-[10.5px] font-bold uppercase tracking-[0.16em] text-white ${k ? 'bg-[#0F766E]' : 'bg-[#94A3B8]'}`}>Kepala Dusun</div>
            <div className="space-y-3 p-5">
                {!k ? (
                    <span className={lencanaKuning}>Belum ditetapkan</span>
                ) : (
                    <>
                        <div className="flex items-center gap-3.5">
                            <Avatar nama={k.nama} foto={null} className="h-14 w-14 rounded-2xl! bg-[#0F766E]! text-base ring-2 ring-[#CFE8E1] ring-offset-2 ring-offset-white" />
                            <div className="min-w-0">
                                <p className="truncate font-bold text-navy">{k.nama}</p>
                                <p className="text-xs text-body">Kepala Dusun {dusun.nama}</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3 border-t border-line pt-3 text-sm">
                            <div><p className="flex items-center gap-1 text-xs text-body"><Lock className="h-3 w-3" aria-hidden="true" />NIK (disamarkan)</p><p className="text-body">{k.nik}</p></div>
                            <div><p className="text-xs text-body">Nomor telepon</p><p className="text-body">{k.telepon}</p></div>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}
