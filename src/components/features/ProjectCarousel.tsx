'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ProjectCarouselProps {
  images: string[];
  title: string;
  autoPlayInterval?: number; // En milisegundos
}

export default function ProjectCarousel({ 
  images, 
  title,
  autoPlayInterval = 4000 // 4 segundos por defecto
}: ProjectCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Cambio automático de imagen
  useEffect(() => {
    if (images.length <= 1) return; // No rotar si solo hay una imagen

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [images.length, autoPlayInterval]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  if (!images || images.length === 0) {
    return null;
  }

  // Si solo hay una imagen, mostrarla sin controles
  if (images.length === 1) {
    return (
      <div className="relative mt-8 h-[400px] w-full overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
        <Image
          src={images[0]}
          alt={`Vista del proyecto ${title}`}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 896px"
          priority
        />
      </div>
    );
  }

  return (
    <div className="relative mt-8 group">
      {/* 📐 TAMAÑO DEL CARRUSEL */}
      {/* Altura (h-XX): h-64 (256px) | h-80 (320px) | h-96 (384px) | h-[400px] (400px) | h-[500px] (500px) | h-[600px] (600px) */}
      {/* Ancho (w-XX): w-full (100%) | max-w-4xl (máx. 896px centrado) */}
      {/* Redondeo: rounded-xl (12px) | rounded-2xl (16px) | rounded-3xl (24px) */}
      <div className="relative h-[400px] w-full overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
        {/* Imágenes */}
        {images.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={image}
              alt={`Vista ${index + 1} del proyecto ${title}`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
              priority={index === 0}
            />
          </div>
        ))}

        {/* Botones de navegación - aparecen al hacer hover */}
        <button
          onClick={goToPrevious}
          className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/80 dark:bg-gray-900/80 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-white dark:hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-100"
          aria-label="Imagen anterior"
        >
          <ChevronLeft className="h-6 w-6 text-gray-900 dark:text-white" />
        </button>
        <button
          onClick={goToNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/80 dark:bg-gray-900/80 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-white dark:hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-100"
          aria-label="Imagen siguiente"
        >
          <ChevronRight className="h-6 w-6 text-gray-900 dark:text-white" />
        </button>

        {/* Indicadores de puntos */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white ${
                index === currentIndex
                  ? 'w-8 bg-white'
                  : 'w-2 bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Ir a la imagen ${index + 1}`}
            />
          ))}
        </div>

        {/* Contador de imágenes */}
        <div className="absolute top-4 right-4 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white">
          {currentIndex + 1} / {images.length}
        </div>
      </div>
    </div>
  );
}
