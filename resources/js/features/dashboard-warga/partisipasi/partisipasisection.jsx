import { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';
import PartisipasiHeader from './partisipasiheader';
import ProjectGrid from './projectgrid';
import ReportModal from './reportmodal';
import PengaduanModal from '../pengaduan/pengaduanmodal';
import { sampleProjects } from '../../landing/radar/radardata';

// Section 2 dashboard warga: Partisipasi Warga.
// projects: daftar proyek desa (ganti dengan data dari Laravel lewat props Inertia).
// submitUrl: endpoint POST untuk laporan (kosong = mode demo).
export default function PartisipasiSection({ projects = sampleProjects, submitUrl = null }) {
    const { url } = usePage();
    const [modal, setModal] = useState({ open: false, projectId: '' });
    const [aduan, setAduan] = useState(false);

    useEffect(() => {
        const query = url.split('?')[1] ?? '';
        if (new URLSearchParams(query).get('aduan') === '1') {
            setAduan(true);
        }
    }, [url]);

    // Dari kartu: proyek terisi otomatis. Dari tombol Unggah Laporan: proyek dipilih sendiri.
    const openModal = (projectId = '') => setModal({ open: true, projectId });
    const closeModal = () => setModal((m) => ({ ...m, open: false }));

    return (
        <section id="partisipasi-warga" aria-labelledby="partisipasi-title" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <PartisipasiHeader onUploadClick={() => openModal()} onComplaintClick={() => setAduan(true)} />

            <div className="mt-5">
                <ProjectGrid projects={projects} onSelect={openModal} />
            </div>

            <ReportModal
                open={modal.open}
                onClose={closeModal}
                projects={projects}
                initialProjectId={modal.projectId}
                submitUrl={submitUrl}
            />

            <PengaduanModal open={aduan} onClose={() => setAduan(false)} />
        </section>
    );
}