import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { projects } from '@/data/content';
import { ROUTES } from '@/constants/routes';
import ProjectCard from '@/components/features/ProjectCard';

export const metadata: Metadata = {
  title: 'Proyectos - Bersahí',
  description: 'Explora todos mis proyectos de desarrollo web y aplicaciones.',
};

export default function ProjectsPage() {
  return (
    //boton para volver a la pagina principal
    <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <Link
        href={ROUTES.HOME}
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-100 rounded mb-8"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Volver a inicio
      </Link>

      {/* Encabezado de la página */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-white-900 dark:text-white sm:text-5xl">
          Proyectos Más Relevantes
        </h1>
        <p className="mt-4 text-lg text-White-600 dark:text-gray-400">
          Una colección completa de mis trabajos y experimentos mas relevantes
        </p>
      </div>

      {/* Grid de proyectos */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </div>
  );
}
