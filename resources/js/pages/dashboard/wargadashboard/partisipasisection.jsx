import { useState } from 'react';
import PartisipasiHeader from './partisipasiheader';
import ProjectGrid from './projectgrid';
import ReportModal from './reportmodal';
import { sampleProjects } from '../../landing/sections/radarsection/radardata';

// Section 2 dashboard warga: Partisipasi Warga.
// projects: daftar proyek desa (ganti dengan data dari Laravel lewat props Inertia).
// submitUrl: endpoint POST untuk laporan (kosong = mode demo).
export default function PartisipasiSection({ projects = sampleProjects, submitUrl = null }) {
    const [modal, setModal] = useState({ open: false, projectId: '' });

    // Dari kartu: proyek terisi otomatis. Dari tombol Unggah Laporan: proyek dipilih sendiri.
    const openModal = (projectId = '') => setModal({ open: true, projectId });
    const closeModal = () => setModal((m) => ({ ...m, open: false }));

    return (
        <section id="partisipasi-warga" aria-labelledby="partisipasi-title">
            <PartisipasiHeader onUploadClick={() => openModal()} />

            <div className="mt-6">
                <ProjectGrid projects={projects} onSelect={openModal} />
            </div>

            <ReportModal
                open={modal.open}
                onClose={closeModal}
                projects={projects}
                initialProjectId={modal.projectId}
                submitUrl={submitUrl}
            />
        </section>
    );
}