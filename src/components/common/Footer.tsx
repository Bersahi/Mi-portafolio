import { Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '@/data/content';

const socialLinks = [
  {
    name: 'LinkedIn',
    href: personalInfo.linkedin,
    icon: Linkedin,
  },
  {
    name: 'Email',
    href: `mailto:${personalInfo.email}`,
    icon: Mail,
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-800 bg-gray-950">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <p className="text-sm text-gray-400">
            © {currentYear} {personalInfo.name}. Todos los derechos reservados.
          </p>
          
          <div className="flex gap-6">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-100 rounded"
                  aria-label={link.name}
                >
                  <span className="sr-only">{link.name}</span>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
