import { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { Eye, Plus } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import { biru, putih, Pesan } from '../../../features/dashboard-pegawai/jenis-surat/bagian';
import { URL_FAQ } from '../../../features/dashboard-pegawai/faq/konstanta';
import Ringkasan from '../../../features/dashboard-pegawai/faq/ringkasan';
import DaftarFaq from '../../../features/dashboard-pegawai/faq/daftarfaq';
import PreviewFaq from '../../../features/dashboard-pegawai/faq/previewfaq';

export default function FaqManagement({ faq }) {
    const [preview, setPreview] = useState(false);

    return (
        <EmployeeLayout aktif="faq" judul="FAQ Management">
            <Head title="FAQ Management" />
            <Pesan />
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-navy">FAQ Management</h1>
                    <p className="mt-1 text-sm text-muted">Kelola pertanyaan dan jawaban yang ditampilkan di halaman publik Jejak Anggaran.</p>
                </div>
                <div className="flex gap-3">
                    <button type="button" onClick={() => setPreview(true)} className={putih}><Eye className="h-4 w-4" />FAQ Preview</button>
                    <Link href={`${URL_FAQ}/tambah`} className={biru}><Plus className="h-4 w-4" />Tambah FAQ</Link>
                </div>
            </div>
            <Ringkasan faq={faq} />
            <DaftarFaq faq={faq} />
            <PreviewFaq open={preview} onClose={() => setPreview(false)} faq={faq} />
        </EmployeeLayout>
    );
}