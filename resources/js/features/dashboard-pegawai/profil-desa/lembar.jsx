import { BungaKawung } from './kawung';

// Pembungkus tiap bagian halaman: nomor bagian bernada emas, judul, dan hiasan bunga kawung di sudut kanan atas.
export default function Lembar({ no, judul, ket, children }) {
    return (
        <section className="relative overflow-hidden rounded-3xl border border-white bg-white/90 p-5 shadow-sm backdrop-blur sm:p-6">
            <BungaKawung className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 text-[#B45309] opacity-[0.1]" />
            <div className="relative flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#FEF3C7] text-sm font-extrabold text-[#92400E] ring-1 ring-[#F5DFA3]">{no}</span>
                <div>
                    <h2 className="text-lg font-bold tracking-[-0.01em] text-navy">{judul}</h2>
                    <p className="text-[13px] text-muted">{ket}</p>
                </div>
            </div>
            <div className="relative mt-4 space-y-4">{children}</div>
        </section>
    );
}
