import { useState } from 'react';
import { FaqBackdrop } from '../../../components/ui/backdrops';


// `faq` datang dari server (halaman '/'): hanya FAQ berstatus tampil, sudah terurut.
export default function Faq({ faq = [] }) {
    const items = faq.map((f) => ({ id: f.id, q: f.pertanyaan, a: f.jawaban }));
    // satu pertanyaan terbuka dalam satu waktu; null = semua tertutup
    const [open, setOpen] = useState(0);

    // Belum ada FAQ yang tampil: seluruh bagian disembunyikan.
    if (items.length === 0) return null;

    return (
        <section id="faq" aria-labelledby="faq-judul" className="relative overflow-hidden bg-slate-50 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <FaqBackdrop />
            <div className="relative mx-auto max-w-4xl">
                <header className="text-center">
                    <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.06em] text-blue-800">
                        PUSAT BANTUAN WARGA
                    </span>
                    <h2 id="faq-judul" className="mt-4 text-balance text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                        Pertanyaan yang Sering Diajukan
                    </h2>
                    <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                        Informasi seputar mekanisme pengurusan surat digital dan transparansi anggaran desa.
                    </p>
                </header>

                <ul className="mt-10 flex flex-col gap-3">
                    {items.map((item, i) => {
                        const isOpen = open === i;
                        return (
                            <li
                                key={item.id}
                                className={`rounded-2xl border bg-white transition-all duration-200 ${
                                    isOpen
                                        ? 'border-blue-200 shadow-sm ring-1 ring-blue-100'
                                        : 'border-slate-200 hover:border-slate-300'
                                }`}
                            >
                                <h3>
                                    <button
                                        type="button"
                                        id={`faq-btn-${i}`}
                                        aria-expanded={isOpen}
                                        aria-controls={`faq-panel-${i}`}
                                        onClick={() => setOpen(isOpen ? null : i)}
                                        className="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-[18px] text-left text-[15px] font-semibold text-navy focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary sm:px-6 sm:text-base"
                                    >
                                        {item.q}
                                        <svg
                                            viewBox="0 0 24 24"
                                            className={`h-5 w-5 shrink-0 text-body transition-transform duration-300 motion-reduce:transition-none ${isOpen ? 'rotate-180 text-primary-dark' : ''}`}
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            aria-hidden="true"
                                        >
                                            <path d="M6 9l6 6 6-6" />
                                        </svg>
                                    </button>
                                </h3>
                                <div
                                    id={`faq-panel-${i}`}
                                    role="region"
                                    aria-labelledby={`faq-btn-${i}`}
                                    inert={!isOpen}
                                    className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                                    }`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="px-5 pb-5 text-[15px] leading-[1.7] text-body sm:px-6">{item.a}</p>
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}