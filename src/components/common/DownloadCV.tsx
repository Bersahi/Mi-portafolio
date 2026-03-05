'use client';

import { Download } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function DownloadCV() {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/CV BERSAHI RIVERA D.pdf';
    link.download = 'CV BERSAHI RIVERA D.pdf';
    link.click();
  };

  return (
    <button
      onClick={handleDownload}
      className={cn(
        'inline-flex items-center gap-2 rounded-lg px-6 py-3',
        'bg-white text-gray-900',
        'hover:bg-gray-100',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-100 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950',
        'transition-colors duration-200 font-medium'
      )}
      aria-label="Descargar CV en formato PDF"
      type="button"
    >
      <Download className="h-4 w-4" aria-hidden="true" />
      <span>Descargar CV</span>
    </button>
  );
}
