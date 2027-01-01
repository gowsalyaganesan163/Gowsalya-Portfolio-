'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '@/data/portfolioData';

export function OpeningCurtain() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    try {
      if (sessionStorage.getItem('gg-opening-seen')) return;
      sessionStorage.setItem('gg-opening-seen', '1');
    } catch {
      return;
    }

    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 1150);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVisible(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Portfolio opening sequence"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#08080D]"
        >
          {/* Deep burgundy ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(139,92,246,0.22) 0%, rgba(33,24,47,0.72) 45%, #08080D 80%)',
            }}
          />

          {/* Soft red light sweep */}
          <motion.div
            aria-hidden="true"
            initial={{ x: '-120%', opacity: 0 }}
            animate={{ x: '160%', opacity: [0, 0.55, 0] }}
            transition={{ duration: 1.05, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 skew-x-[-18deg]"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(196,181,253,0.28) 50%, transparent 100%)',
            }}
          />

          {/* Glowing red GG monogram */}
          <motion.div
            initial={{ scale: 0.72, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#8B5CF6] font-display text-2xl font-black italic text-[#F5F3FA] shadow-[0_0_40px_rgba(139,92,246,0.65)]"
          >
            {PROFILE.mark}
          </motion.div>

          {/* Animated PORTFOLIO lettering */}
          <div className="relative mt-5 overflow-hidden px-4">
            <motion.p
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-black italic uppercase tracking-[0.14em] text-[#F5F3FA] sm:text-5xl"
              style={{ fontWeight: 900 }}
            >
              PORTFOLIO
            </motion.p>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="relative mt-2 text-xs font-medium text-[#B2AABD]"
          >
            Gowsalya Ganesan · Click anywhere to skip
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
