// Panel kanan (gambar placeholder) untuk pop-up login dan daftar.
// Untuk memakai foto sendiri, isi AUTH_IMAGE di authmodal.jsx.
const Check = () => (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-[#9CC4EC]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12.5l3 3 5-6" />
    </svg>
);

function Bar({ label, value }) {
    return (
        <div>
            <div className="flex items-center justify-between text-[13px]">
                <span className="text-[#D6E4F2]">{label}</span>
                <span className="font-semibold text-white">{value}%</span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-white/15">
                <div className="h-2 rounded-full bg-gradient-to-r from-primary to-[#60A5FA]" style={{ width: `${value}%` }} />
            </div>
        </div>
    );
}

const glass = 'rounded-2xl border border-white/15 bg-white/10 backdrop-blur-sm';

export default function AuthIllustration({ mode }) {
    const login = mode !== 'register';

    return (
        <div className="relative flex h-full flex-col justify-between p-10 text-white">
            {/* latar: cahaya lembut + titik-titik */}
            <div aria-hidden="true" className="absolute -right-28 -top-28 h-[380px] w-[380px] rounded-full bg-primary/25 blur-3xl" />
            <div aria-hidden="true" className="absolute -bottom-32 -left-24 h-[340px] w-[340px] rounded-full bg-cta/30 blur-3xl" />
            <div
                aria-hidden="true"
                className="absolute right-8 top-8 h-[100px] w-[150px] opacity-60"
                style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.35) 1.5px, transparent 1.5px)', backgroundSize: '16px 16px' }}
            />

            <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[13px] font-semibold text-[#D6E4F2]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#60A5FA]" />
                    {login ? 'Transparansi dana desa' : 'Layanan desa digital'}
                </span>
                <h2 className="mt-5 max-w-[380px] text-balance text-[30px] font-bold leading-[1.15] tracking-[-0.02em]">
                    {login ? 'Setiap rupiah anggaran desa bisa Anda pantau.' : 'Satu akun untuk semua layanan desa.'}
                </h2>
            </div>

            {/* kartu contoh (ilustrasi) */}
            <div className="relative my-8" aria-hidden="true">
                {login ? (
                    <div className={`${glass} p-5`}>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#B7CCE0]">Realisasi APBDes</p>
                                <p className="mt-1 text-2xl font-bold">68%</p>
                            </div>
                            <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/15">
                                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" />
                                    <path d="M8.5 12l2.5 2.5 4.5-5" />
                                </svg>
                            </span>
                        </div>
                        <div className="mt-5 space-y-4">
                            <Bar label="Pembangunan" value={72} />
                            <Bar label="Kesehatan" value={58} />
                            <Bar label="Pendidikan" value={81} />
                        </div>
                        <p className="mt-4 text-[12px] text-[#B7CCE0]">Contoh tampilan data</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {[
                            ['1', 'Daftar dengan NIK', 'Empat isian, tanpa biaya.'],
                            ['2', 'Ajukan surat dari rumah', 'Tanpa antre di kantor desa.'],
                            ['3', 'Lacak berkas dan pantau anggaran', 'Status terbuka untuk semua warga.'],
                        ].map(([n, t, d]) => (
                            <div key={n} className={`${glass} flex items-center gap-4 p-4`}>
                                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-[15px] font-bold text-navy">{n}</span>
                                <div>
                                    <p className="text-[15px] font-semibold">{t}</p>
                                    <p className="text-[13px] text-[#B7CCE0]">{d}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <ul className="relative space-y-2.5 text-[14px] text-[#D6E4F2]">
                <li className="flex items-center gap-2.5"><Check />Bebas pungli, semua proses tercatat</li>
                <li className="flex items-center gap-2.5"><Check />Data pribadi Anda dilindungi</li>
            </ul>
        </div>
    );
}
