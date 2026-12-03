import ProjectCard from './projectcard';

// Kartu proyek berjejer 2 kolom (1 kolom di layar HP), lalu turun ke bawah.
export default function ProjectGrid({ projects, onSelect }) {
    if (projects.length === 0) {
        return (
            <p className="rounded-2xl border border-dashed border-line bg-white px-6 py-10 text-center text-[13px] text-body">
                Belum ada proyek desa yang bisa dilaporkan.
            </p>
        );
    }

    return (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {projects.map((project) => (
                <li key={project.id} className="flex">
                    <ProjectCard project={project} onSelect={onSelect} />
                </li>
            ))}
        </ul>
    );
}