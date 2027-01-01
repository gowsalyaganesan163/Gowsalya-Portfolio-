import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { AmbientBackground } from '@/components/AmbientBackground';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

export default function NotFound() {
  return (
    <div className="relative min-h-screen bg-[#08080D] text-[#F5F3FA]">
      <AmbientBackground />
      <SiteHeader />
      <main className="relative z-10 mx-auto flex max-w-[1280px] flex-col items-start px-6 py-24 lg:px-12">
        <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#C4B5FD]">
          404 · Page Not Found
        </p>
        <h1 className="mt-4 font-display text-5xl italic uppercase text-[#F5F3FA] sm:text-6xl">
          THIS PAGE COULD NOT BE <span className="text-[#8B5CF6]">FOUND.</span>
        </h1>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#8B5CF6] px-6 py-3 text-sm font-semibold text-[#F5F3FA] transition-colors hover:bg-[#C4B5FD]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return Home
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
