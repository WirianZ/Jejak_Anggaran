import ProjectCard from './projectcard';

// Kartu proyek berjejer 2 kolom (1 kolom di layar HP), lalu turun ke bawah.
export default function ProjectGrid({ projects, onSelect }) {
    if (projects.length === 0) {
        return (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-10 text-center">
                <p className="text-sm font-semibold text-slate-700">Belum ada proyek desa</p>
                <p className="mt-1 text-xs text-slate-500">Proyek fisik desa yang dapat dilaporkan akan tampil di sini.</p>
            </div>
        );
    }

    return (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {projects.map((project) => (
                <li key={project.id} className="flex">
                    <ProjectCard project={project} onSelect={onSelect} />
                </li>
            ))}
        </ul>
    );
}