// Latar dashboard utama: langit biru muda berbintik dengan tiga cahaya (biru, hijau kebiruan, kuning) yang bergerak pelan.
// Dipasang lewat prop `latar` pada EmployeeLayout. Murni hiasan, jadi disembunyikan dari pembaca layar.
export default function LatarDasbor() {
    return (
        <div aria-hidden="true" className="latar-dasbor pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <span className="cahaya-melayang absolute -left-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-[#60A5FA]/35 blur-3xl" />
            <span className="cahaya-melayang absolute -right-40 top-[28rem] h-[28rem] w-[28rem] rounded-full bg-[#5EEAD4]/30 blur-3xl [animation-delay:-6s]" />
            <span className="cahaya-melayang absolute -bottom-40 left-1/4 h-[26rem] w-[26rem] rounded-full bg-[#FCD34D]/25 blur-3xl [animation-delay:-11s]" />
        </div>
    );
}
