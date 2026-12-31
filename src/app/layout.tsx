import type { Metadata } from 'next';
import { Toaster } from 'sonner';
import { Assistant } from '@/components/Assistant';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import './globals.css';

export const metadata: Metadata = { title: 'Bechedaw.com: Buy and sell pre-owned goods', description: 'A community marketplace for pre-owned goods in Bangladesh.' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="bazaar" data-scroll-behavior="smooth">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=Figtree:wght@400;500;600;700&display=swap" />
      </head>
      <body>
        <Navbar />
        <main className="min-h-[70vh]">{children}</main>
        <Footer />
        <Assistant />
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
