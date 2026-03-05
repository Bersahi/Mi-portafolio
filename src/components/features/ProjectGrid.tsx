import { projects } from '@/data/content';
import ProjectCard from './ProjectCard';

export default function ProjectGrid() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Proyectos destacados
        </h2>
        <p className="mt-4 text-lg text-gray-400">
          Una selección de mis trabajos más recientes y destacados
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {featuredProjects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
