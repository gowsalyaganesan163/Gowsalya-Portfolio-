'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export function AmbientBackground() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const midLayerY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['0%', '18%'],
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#08080D]"
    >
      {/* Top-left deep burgundy & warm red ambient light */}
      <div
        className="ambient-burgundy-one absolute -left-44 -top-44 h-[720px] w-[720px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(33,24,47,0.95) 0%, rgba(139,92,246,0.11) 42%, rgba(8,8,13,0) 74%)',
        }}
      />

      {/* Mid-right soft red & burgundy reflection that shifts gently on scroll */}
      <motion.div
        style={{ y: midLayerY }}
        className="ambient-burgundy-two absolute right-[-12%] top-[10%] h-[680px] w-[680px] rounded-full"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(139,92,246,0.13) 0%, rgba(33,24,47,0.75) 45%, rgba(8,8,13,0) 74%)',
          }}
        />
      </motion.div>

      {/* Lower-left deep burgundy shadow blend */}
      <div
        className="ambient-burgundy-one absolute bottom-[-16%] left-[10%] h-[620px] w-[620px] rounded-full"
        style={{
          animationDelay: '-12s',
          background:
            'radial-gradient(circle, rgba(33,24,47,0.82) 0%, rgba(196,181,253,0.07) 48%, rgba(8,8,13,0) 74%)',
        }}
      />
    </div>
  );
}
