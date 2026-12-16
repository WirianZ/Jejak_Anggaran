import { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { Eye, Plus } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import { Pesan } from '../../../features/dashboard-pegawai/jenis-surat/bagian';
import { URL_FAQ } from '../../../features/dashboard-pegawai/faq/konstanta';
import Ringkasan from '../../../features/dashboard-pegawai/faq/ringkasan';
import DaftarFaq from '../../../features/dashboard-pegawai/faq/daftarfaq';
import PreviewFaq from '../../../features/dashboard-pegawai/faq/previewfaq';

export default function FaqManagement({ faq }) {
    const [preview, setPreview] = useState(false);

    return (
        <EmployeeLayout aktif="faq" judul="FAQ Management">
            <Head title="FAQ Management - PrajaHub" />
            <Pesan />

            <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                        <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                            FAQ Management
                        </h1>
                        <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                            Bantuan Publik
                        </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 sm:text-[13px]">
                        Kelola pertanyaan dan jawaban yang ditampilkan pada halaman publik PrajaHub.
                    </p>
                </div>

                <div className="flex flex-col gap-2 sm:shrink-0 sm:flex-row sm:items-center">
                    <button
                        type="button"
                        onClick={() => setPreview(true)}
                        className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/30 sm:h-9 sm:w-auto"
                    >
                        <Eye className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        <span>Pratinjau FAQ</span>
                    </button>
                    <Link
                        href={`${URL_FAQ}/tambah`}
                        className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-500/40 focus-visible:ring-offset-2 sm:h-9 sm:w-auto"
                    >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        <span>Tambah FAQ</span>
                    </Link>
                </div>
            </header>

            <Ringkasan faq={faq} />
            <DaftarFaq faq={faq} />
            <PreviewFaq open={preview} onClose={() => setPreview(false)} faq={faq} />
        </EmployeeLayout>
    );
}
