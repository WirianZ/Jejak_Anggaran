// Latar khusus halaman Master User: kertas registri keunguan dengan garis diagonal halus
// dan pola sidik jari samar di pojok kanan atas. Dipasang lewat prop `latar` pada EmployeeLayout.
// Murni hiasan, jadi disembunyikan dari pembaca layar.

export default function LatarRegistri() {
    return (
        <div aria-hidden="true" className="latar-registri pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <svg
                viewBox="0 0 200 240"
                fill="none"
                stroke="currentColor"
                className="absolute -right-24 -top-10 h-[34rem] w-[28rem] rotate-[14deg] text-[#5B33C4] opacity-[0.09] sm:-right-10 sm:h-[44rem] sm:w-[36rem]"
            >
                {Array.from({ length: 16 }, (_, i) => (
                    <ellipse key={i} cx="100" cy="125" rx={10 + i * 5.6} ry={14 + i * 7} strokeWidth={i % 4 === 0 ? 1.4 : 0.8} strokeDasharray={i % 3 === 2 ? '10 4' : undefined} />
                ))}
            </svg>
        </div>
    );
}
