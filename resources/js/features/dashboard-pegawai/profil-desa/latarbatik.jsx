import { PolaKawung } from './kawung';

// Latar khusus halaman Profil Desa: kertas krem hangat bermotif kawung yang memudar ke bawah.
// Dipasang lewat prop `latar` pada EmployeeLayout. Murni hiasan, jadi disembunyikan dari pembaca layar.
export default function LatarBatik() {
    return (
        <div aria-hidden="true" className="latar-batik pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <PolaKawung className="absolute inset-0 h-full w-full text-[#B45309] opacity-[0.1] [mask-image:linear-gradient(180deg,#000,transparent_72%)]" ukuran={52} />
        </div>
    );
}
