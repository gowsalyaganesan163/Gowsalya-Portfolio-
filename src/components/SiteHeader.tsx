'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '@/data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      setActiveId('projects');
      return;
    }

    const els = NAV_ITEMS.map((i) => document.getElementById(i.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-22% 0px -58% 0px', threshold: [0.1, 0.25, 0.5] },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 px-4 pt-4 sm:px-6"
    >
      <nav
        aria-label="Primary navigation"
        className={`glass-surface mx-auto flex max-w-3xl items-center justify-between rounded-full px-3 py-2 transition-all duration-300 ${
          scrolled ? 'border-[rgba(196,181,253,0.22)]' : ''
        }`}
      >
        <Link
          href="/#home"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-2.5 pl-1"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8B5CF6] font-display text-sm italic text-[#F5F3FA] shadow-[0_0_16px_rgba(139,92,246,0.45)] transition-transform duration-200 group-hover:scale-105">
            {PROFILE.mark}
          </span>
          <span className="font-mono-label text-[11px] uppercase tracking-widest text-[#F5F3FA] sm:hidden">
            Gowsalya
          </span>
        </Link>

        {/* Desktop centered links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'text-[#F5F3FA]'
                    : 'text-[#B2AABD] hover:text-[#F5F3FA]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : 'nav-red-pill'}
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border border-[#8B5CF6]/55 bg-[#21182F]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
          <Link
            href="/projects"
            className="ml-1 rounded-full border border-[rgba(196,181,253,0.18)] px-3 py-1.5 font-mono-label text-[11px] uppercase tracking-wider text-[#C4B5FD] transition-colors hover:border-[#8B5CF6] hover:bg-[#21182F]"
          >
            Archive
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-full border border-[rgba(196,181,253,0.18)] bg-[#08080D]/80 p-2 text-[#F5F3FA] transition-colors hover:border-[#8B5CF6] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Animated mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="glass-surface mx-auto mt-2 max-w-3xl overflow-hidden rounded-2xl p-4 md:hidden"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <Link
                    key={item.id}
                    href={`/#${item.id}`}
                    onClick={() => {
                      setActiveId(item.id);
                      setMobileOpen(false);
                    }}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border border-[#8B5CF6]/50 bg-[#21182F] text-[#F5F3FA]'
                        : 'text-[#B2AABD] hover:bg-[#111019] hover:text-[#F5F3FA]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/projects"
                onClick={() => setMobileOpen(false)}
                className="col-span-2 rounded-xl border border-[rgba(196,181,253,0.15)] bg-[#08080D]/80 px-3.5 py-2.5 text-center font-mono-label text-xs uppercase tracking-wider text-[#C4B5FD]"
              >
                Project Archive
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
