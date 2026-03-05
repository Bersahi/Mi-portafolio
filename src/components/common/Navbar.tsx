'use client';

import Link from 'next/link';
import { ROUTES } from '@/constants/routes';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-800 bg-gray-950/80 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-center px-6 py-4 lg:px-8" aria-label="Navegación principal">
        <Link href={ROUTES.HOME} className="-m-1.5 p-1.5 text-xl font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-100 rounded">
          Bersahí
        </Link>
      </nav>
    </header>
  );
}
