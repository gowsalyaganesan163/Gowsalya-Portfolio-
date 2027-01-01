'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUp, Github, Mail } from 'lucide-react';
import { PROFILE } from '@/data/portfolioData';

const FOOTER_CHARS = 'GOWSALYA GANESAN'.split('');

export function SiteFooter() {
  const [localTime, setLocalTime] = useState('');
  const prefersReducedMotion = useReducedMotion();
  const footerRef = useRef<HTMLElement>(null);
  const inView = useInView(footerRef, { amount: 0.1 });

  useEffect(() => {
    const update = () => {
      try {
        setLocalTime(
          new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          }).format(new Date()),
        );
      } catch {
        setLocalTime('');
      }
    };
    update();
    const t = setInterval(update, 30000);
    return () => clearInterval(t);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer
      ref={footerRef}
      className="relative z-10 overflow-hidden border-t border-[rgba(196,181,253,0.14)] bg-[#08080D] pt-12 pb-10"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
        {/* Top utility row: identity + links */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-lg font-bold text-[#F5F3FA]">{PROFILE.name}</p>
            <p className="mt-1 text-xs font-medium text-[#B2AABD]">
              {PROFILE.labName} {localTime ? `· ${localTime} IST` : ''}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#B2AABD]">
            <Link href="/projects" className="crimson-underline hover:text-[#F5F3FA]">
              Project Archive
            </Link>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="crimson-underline inline-flex items-center gap-1.5 hover:text-[#F5F3FA]"
            >
              <Github className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="crimson-underline inline-flex items-center gap-1.5 hover:text-[#F5F3FA]"
            >
              <Mail className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
              Email
            </a>
          </div>
        </div>

        {/* Enormous Animated SVG Outline Name */}
        <div className="mt-10 overflow-hidden">
          <motion.div
            initial={prefersReducedMotion ? false : { y: 42, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <svg
              viewBox="0 0 1200 175"
              role="img"
              aria-label="Gowsalya Ganesan"
              className="h-auto w-full select-none overflow-visible"
            >
              {/* Base fine muted outline */}
              <text
                x="600"
                y="142"
                textAnchor="middle"
                fill="transparent"
                stroke="rgba(245, 240, 235, 0.16)"
                strokeWidth="1.25"
                style={{
                  fontFamily:
                    'var(--font-display), Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif',
                  fontWeight: 900,
                  fontStyle: 'italic',
                  fontSize: '148px',
                  letterSpacing: '0.02em',
                }}
              >
                GOWSALYA GANESAN
              </text>

              {/* Animated vivid red neon tracing strokes staggered per character */}
              {!prefersReducedMotion && inView && (
                <text
                  x="600"
                  y="142"
                  textAnchor="middle"
                  fill="transparent"
                  style={{
                    fontFamily:
                      'var(--font-display), Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif',
                    fontWeight: 900,
                    fontStyle: 'italic',
                    fontSize: '148px',
                    letterSpacing: '0.02em',
                  }}
                >
                  {FOOTER_CHARS.map((char, idx) => (
                    <tspan
                      key={idx}
                      stroke="#8B5CF6"
                      strokeWidth="2.1"
                      className="footer-neon-trace"
                      style={{
                        animationDelay: `${-(idx * 0.45)}s`,
                      }}
                    >
                      {char}
                    </tspan>
                  ))}
                </text>
              )}
            </svg>
          </motion.div>
        </div>

        {/* Bottom bar: Copyright + Back to Top */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[rgba(196,181,253,0.1)] pt-6 text-xs text-[#B2AABD] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Gowsalya Ganesan. All rights reserved.</p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="group inline-flex items-center gap-1.5 rounded-full border border-[rgba(196,181,253,0.16)] bg-[#111019] px-4 py-1.5 text-xs font-medium text-[#F5F3FA] transition-colors hover:border-[#8B5CF6] hover:text-[#C4B5FD]"
          >
            Back to Top
            <ArrowUp
              className="h-3.5 w-3.5 text-[#8B5CF6] transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
