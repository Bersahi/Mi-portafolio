import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Mail } from 'lucide-react';
import { projects } from '@/data/content';
import { ROUTES } from '@/constants/routes';
import ProjectCarousel from '@/components/features/ProjectCarousel';

interface ProjectPageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return {
      title: 'Proyecto no encontrado',
    };
  }

  return {
    title: `${project.title} - Bersahí`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-4xl px-6 py-20 lg:px-8">
      {/* 🎨 ENLACE "VOLVER" - Siempre visible con fondo */}
      <Link
        href={ROUTES.PROJECTS}
        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 dark:focus-visible:ring-gray-100 rounded-lg"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Volver a proyectos
      </Link>

      <header className="mt-8">
        {/* 🎨 TÍTULO PRINCIPAL - Color: text-gray-900 (ejemplo: text-blue-900, text-purple-900) */}
        <h1 className="text-4xl font-bold tracking-tight text-White-900 dark:text-white sm:text-5xl">
          {project.title}
        </h1>
        {/* 🎨 DESCRIPCIÓN PRINCIPAL - Color: text-gray-600 (ejemplo: text-blue-600, text-purple-600) */}
        <p className="mt-4 text-xl text-White-600 dark:text-White-400">
          {project.description}
        </p>
      </header>

      {/* �️ CARRUSEL DE IMÁGENES DEL PROYECTO */}
      {/* Cambia automáticamente cada 4 segundos (puedes ajustarlo en el componente) */}
      {/* Para editar el tamaño, ve a: src/components/features/ProjectCarousel.tsx */}
      {/* Las imágenes del carrusel son INDEPENDIENTES de la imagen de portada */}
      {project.images && project.images.length > 0 && (
        <ProjectCarousel 
          images={project.images} 
          title={project.title}
          autoPlayInterval={4000}
        />
      )}

      <div className="mt-8">
        {/* 🎨 BOTÓN "SOLICITA INFORMACIÓN" - Fondo: bg-gray-900 | Texto: text-white | Hover: hover:bg-gray-800 */}
        <Link
          href="/#contacto"
          className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-6 py-3 text-white hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 dark:focus-visible:ring-gray-100 focus-visible:ring-offset-2 transition-colors duration-200 font-medium"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          Solicita Información
        </Link>
      </div>

      <section className="mt-12">
        {/* 🎨 TÍTULO DE SECCIÓN - Color: text-gray-900 (ejemplo: text-blue-900, text-red-900) */}
        <h2 className="text-2xl font-bold text-White-900 dark:text-white">
          Descripción del proyecto
        </h2>
        {/* 🎨 TEXTO DE SECCIÓN - Color: text-gray-600 (ejemplo: text-blue-600, text-red-600) */}
        <p className="mt-4 text-lg leading-8 text-White-600 dark:text-White-400">
          {project.longDescription}
        </p>
      </section>

      <section className="mt-12">
        {/* 🎨 TÍTULO DE SECCIÓN - Color: text-gray-900 (ejemplo: text-green-900, text-purple-900) */}
        <h2 className="text-2xl font-bold text-White-900 dark:text-white">
          Tecnologías utilizadas
        </h2>
        <div className="mt-4 flex flex-wrap gap-3" aria-label="Lista de tecnologías">
          {/* 🎨 TAGS DE TECNOLOGÍAS - Fondo: bg-gray-100 | Texto: text-gray-700 */}
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-gray-100 dark:bg-gray-800 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>
    </article>
  );
}
