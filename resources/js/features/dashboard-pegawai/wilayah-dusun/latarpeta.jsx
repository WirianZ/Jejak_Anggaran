import { useMemo } from 'react';
import { lingkarKontur } from './bentuk';

// Latar khusus halaman Wilayah Dusun: kertas peta kehijauan berkisi dengan garis kontur samar seperti peta topografi.
// Dipasang lewat prop `latar` pada EmployeeLayout. Murni hiasan, jadi disembunyikan dari pembaca layar.

function Kontur({ benih, cx, cy, mulai, jarak, jumlah, className }) {
    const garis = useMemo(() => Array.from({ length: jumlah }, (_, i) => lingkarKontur(benih, cx, cy, mulai + i * jarak)), [benih, cx, cy, mulai, jarak, jumlah]);
    return (
        <svg viewBox="0 0 600 600" fill="none" stroke="currentColor" className={className}>
            {garis.map((d, i) => (
                <path key={i} d={d} strokeWidth={i % 4 === 0 ? 1.6 : 0.9} />
            ))}
        </svg>
    );
}

export default function LatarPeta() {
    return (
        <div aria-hidden="true" className="latar-peta pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <Kontur benih={7} cx={300} cy={300} mulai={16} jarak={19} jumlah={15} className="absolute -right-40 -top-24 h-[34rem] w-[34rem] text-[#0F766E] opacity-[0.13] sm:-right-20 sm:h-[42rem] sm:w-[42rem]" />
            <Kontur benih={19} cx={300} cy={300} mulai={14} jarak={22} jumlah={12} className="absolute -bottom-52 -left-44 hidden h-[34rem] w-[34rem] text-[#0F766E] opacity-[0.10] lg:block" />
        </div>
    );
}
