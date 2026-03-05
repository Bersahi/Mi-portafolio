export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  image: string; // 🖼️ Imagen de PORTADA (solo para cuadrícula de proyectos)
  images?: string[]; // 🎠 Imágenes del CARRUSEL (solo para vista detallada) - máximo 3, independientes de 'image'
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
