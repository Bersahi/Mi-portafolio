'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { personalInfo } from '@/data/content';
import { ROUTES } from '@/constants/routes';
import DownloadCV from '../common/DownloadCV';
import { Linkedin, Mail, Briefcase } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-73px)] items-center justify-center px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-6xl w-full">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16">
          {/* Foto de perfil - Izquierda */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-shrink-0"
          >
            <div className="relative w-64 h-80 lg:w-80 lg:h-96 rounded-2xl overflow-hidden border-2 border-blue-600/30 shadow-2xl shadow-blue-600/20">
              <Image
                src="/profilepic.jpg"
                alt="Bersahí - Software Developer"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>

          {/* Textos - Derecha */}
          <div className="flex-1 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight">
                Hola, soy{' '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {personalInfo.name}
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-300"
            >
              {personalInfo.title}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base sm:text-lg text-gray-400 max-w-2xl"
            >
              {personalInfo.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
            >
              <DownloadCV />
              <Link
                href={ROUTES.PROJECTS}
                className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-white border border-gray-700 hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-100 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950 transition-colors duration-200 font-medium"
                aria-label="Ver mis proyectos"
              >
                <span>Ver proyectos</span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center justify-center lg:justify-start gap-6 pt-2"
            >
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-100 rounded p-2"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" aria-hidden="true" />
              </a>
              <a
                href="https://candidato.gt.computrabajo.com/candidate/home"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-100 rounded p-2"
                aria-label="Computrabajo"
              >
                <Briefcase className="h-6 w-6" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-gray-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-100 rounded p-2"
                aria-label="Email"
              >
                <Mail className="h-6 w-6" aria-hidden="true" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
