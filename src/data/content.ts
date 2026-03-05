import { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'gestion-de-tareas-tipo-bpm',
    title: 'Gestion de Tareas tipo BPM',
    description: 'Sistema BPM para la Gestión, Seguimiento y Control de Tareas Institucionales',
    longDescription: 'Sistema BPM (Business Process Management) desarrollado para la DIGEF (Dirección General de Educación Física), enfocado en la gestión y seguimiento de tareas institucionales. Permite asignar y controlar tareas individuales y grupales, medir tiempos de ejecución, generar estadísticas y reportes, así como monitorear el progreso y la ubicación de actividades, optimizando la eficiencia y el control de los procesos operativos.',
    technologies: ['Next.js 14', 'Nest.js', 'Material UI', 'Prisma', 'PostgreSQL', 'Docker'],
    image: '/projects/portadadigef.png', // 🖼️ Portada (cuadrícula)
    images: ['/projects/digef1.png', '/projects/digef2.png', '/projects/digef3.png'], // 🎠 Carrusel
    featured: true,
  },
  {
    id: 'tracking-de-rutas-envios-y-guias',
    title: 'Tracking de rutas, Envios y Guias',
    description: 'Sistema Web interno para "Valor Express", empresa de tipo courier, con gestión de envíos, seguimiento en tiempo real y panel de administración.',
    longDescription:
      'Sistema web de gestión para empresas de mensajería y courier, enfocado en la creación, rastreo y control de envíos de forma centralizada. Permite generar guías, monitorear estados en tiempo real, administrar rutas y visualizar métricas operativas desde un panel administrativo moderno, optimizando los procesos logísticos y mejorando la eficiencia en la operación diaria.',
    technologies: ['Next.js', 'Node.js', 'Java SpringBoot', 'Docker', 'Taildwind.css'],
    image: '/projects/portadavalor.png', // 🖼️ Portada (cuadrícula)
    images: ['/projects/valor1.png', '/projects/valor2.png', '/projects/valor3.png'], // 🎠 Carrusel
    featured: true,
  },
  {
    id: 'ERP-para-empresas',
    title: 'ERP para empresas',
    description: 'Sistema ERP integral y adaptable, diseñado para centralizar y optimizar la gestión operativa, administrativa y de servicios en hoteles, restaurantes y otros entornos empresariales desde una sola plataforma.',
    longDescription:
      'Sistema ERP integral diseñado inicialmente para hoteles y restaurantes, pero adaptable a prácticamente cualquier rubro empresarial. La plataforma centraliza la gestión de reservas, habitaciones, operaciones internas, limpieza, restaurante, reportes y control administrativo desde un solo entorno, facilitando la automatización de procesos y la toma de decisiones. Incluye paneles de control con métricas clave, seguimiento operativo en tiempo real y una interfaz moderna y escalable, orientada a mejorar la eficiencia, el control y la organización de las operaciones empresariales.',
    technologies: ['Next.js', 'TypeScript', 'Java SpringBoot', 'Service Workers', 'PostgreSQL', 'Claude Services AWS', 'Docker', 'Taildwind.css'],
    image: '/projects/portadahotel.png', // 🖼️ Portada (cuadrícula)
    images: ['/projects/hotel1.png', '/projects/hotel2.png', '/projects/hotel3.png'], // 🎠 Carrusel
    featured: true,
  },
]; 
export const personalInfo = {
  name: 'Bersahí',
  title: 'Desarrollador de Software',
  description:
    'Desarrolladora Frontend enfocada en transformar ideas en interfaces web claras, funcionales y visualmente consistentes, creando experiencias digitales modernas centradas en el usuario.',
  email: 'devbrivera@outlook.com',
  //github: 'https://github.com/tulio',
  linkedin: 'https://www.linkedin.com/in/bersahí-rivera-ramirez-021862324/',
};
