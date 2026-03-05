'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { Project } from '@/types';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn(
        'group relative overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800',
        'bg-white dark:bg-gray-900 transition-all duration-300',
        'hover:shadow-xl dark:hover:shadow-2xl dark:hover:shadow-gray-900/50',
        'focus-within:ring-2 focus-within:ring-gray-900 dark:focus-within:ring-gray-100'
      )}
    >
      <Link href={ROUTES.PROJECT_DETAIL(project.id)} className="block focus:outline-none">
        {/* 📐 TAMAÑO Y AJUSTE DE IMAGEN DE PORTADA */}
        {/* Altura: h-48 (192px) | h-56 (224px) | h-64 (256px) | h-72 (288px) */}
        {/* Ajuste de imagen (en la línea del <Image>): */}
        {/*   - object-cover: Cubre todo el espacio, puede recortar partes (ACTUAL) */}
        {/*   - object-contain: Muestra la imagen completa, puede dejar espacios en blanco */}
        {/*   - object-fill: Estira la imagen para llenar todo el espacio */}
        {/*   - object-scale-down: Como contain pero no agranda imágenes pequeñas */}
        <div className="relative h-64 w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
          {project.image ? (
            <Image
              src={project.image}
              alt={`Vista previa del proyecto ${project.title}`}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-gray-400 dark:text-gray-600">
              <span className="text-sm">Sin imagen</span>
            </div>
          )}
        </div>

        <div className="p-6">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {project.title}
          </h3>
          
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2" aria-label="Tecnologías utilizadas">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-gray-100 dark:bg-gray-800 px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-300"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="rounded-full bg-gray-100 dark:bg-gray-800 px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-300">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>
        </div>
      </Link>

      <div className="flex gap-2 border-t border-gray-200 dark:border-gray-800 p-4">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 dark:focus-visible:ring-gray-100 transition-colors"
            aria-label={`Ver código de ${project.title} en GitHub`}
            onClick={(e) => e.stopPropagation()}
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>Código</span>
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 dark:focus-visible:ring-gray-100 transition-colors"
            aria-label={`Ver demo en vivo de ${project.title}`}
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            
          </a>
        )}
      </div>
    </motion.article>
  );
}
