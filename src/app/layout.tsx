import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Bersahí - Developer",
  description: "Portafolio profesional de Bersahí, desarrolladora frontend especializada en Next.js, React y TypeScript. Creando experiencias web modernas y accesibles.",
  keywords: ["frontend", "developer", "react", "nextjs", "typescript", "portfolio"],
  authors: [{ name: "Bersahí" }],
  openGraph: {
    title: "Bersahí - Developer",
    description: "Portafolio profesional de Bersahí",
    type: "website",
    locale: "es_ES",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className="min-h-screen bg-gray-950 text-white antialiased font-sans">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
