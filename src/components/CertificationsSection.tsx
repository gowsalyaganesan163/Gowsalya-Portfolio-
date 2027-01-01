'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Award, BadgeCheck, Compass, X } from 'lucide-react';
import { CERTIFICATIONS } from '@/data/portfolioData';
import { CertificationEntry } from '@/types/portfolio';
import { MotionReveal, SectionHeading } from './MotionReveal';

export function CertificationsSection() {
  const [selected, setSelected] = useState<CertificationEntry | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!selected) return;
    closeRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
        <MotionReveal>
          <p className="text-sm font-medium text-[#C4B5FD]">
            05 / Credentials
          </p>
        </MotionReveal>
        <SectionHeading
          id="certifications-heading"
          lineOne="CERTIFICATIONS &"
          lineTwo="RECOGNITION."
          inline
          delay={0.06}
          className="mt-3"
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((item, idx) => {
            const Icon =
              item.type === 'achievement'
                ? Award
                : item.type === 'simulation'
                  ? Compass
                  : BadgeCheck;

            return (
              <motion.button
                key={idx}
                type="button"
                onClick={() => setSelected(item)}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.1 }}
                whileHover={prefersReducedMotion ? undefined : { y: -5, rotateX: 2, rotateY: -2 }}
                transition={{ duration: 0.3, delay: (idx % 3) * 0.05 }}
                className="glass-surface luxury-sweep group flex flex-col justify-between rounded-2xl p-6 text-left transition-colors hover:border-[#8B5CF6]/65"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-[#21182F] text-[#C4B5FD]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-[rgba(196,181,253,0.16)] bg-[#08080D] px-2.5 py-0.5 font-mono-label text-[10px] uppercase tracking-wider text-[#C4B5FD]">
                      {item.type === 'achievement'
                        ? 'Achievement'
                        : item.type === 'simulation'
                          ? 'Job Simulation'
                          : 'Certification'}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl italic uppercase leading-snug text-[#F5F3FA] transition-colors group-hover:text-[#C4B5FD]">
                    {item.title}
                  </h3>
                </div>

                {(item.issuer || item.date) && (
                  <p className="mt-4 border-t border-[rgba(196,181,253,0.12)] pt-3 font-mono-label text-[11px] uppercase tracking-wider text-[#B2AABD]">
                    {[item.issuer, item.date].filter(Boolean).join(' · ')}
                  </p>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Credential summary dialog */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-[#8B5CF6]/40 bg-[#111019] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[rgba(196,181,253,0.14)] pb-4">
                <div>
                  <p className="font-mono-label text-[10px] uppercase tracking-widest text-[#C4B5FD]">
                    {selected.type}
                  </p>
                  <h3 id="cert-modal-title" className="mt-1 font-display text-2xl italic uppercase text-[#F5F3FA]">
                    {selected.title}
                  </h3>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close credential preview"
                  className="rounded-full border border-[rgba(196,181,253,0.18)] bg-[#08080D] p-2 text-[#B2AABD] hover:border-[#8B5CF6] hover:text-[#F5F3FA]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="mt-4 space-y-2 text-sm text-[#B2AABD]">
                {selected.issuer && (
                  <p>
                    <span className="text-[#F5F3FA]">Issuer:</span> {selected.issuer}
                  </p>
                )}
                {selected.date && (
                  <p>
                    <span className="text-[#F5F3FA]">Date:</span> {selected.date}
                  </p>
                )}
                <p className="pt-2 text-xs text-[#C4B5FD]">
                  Certificate image not uploaded yet; verified from portfolio credentials.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
