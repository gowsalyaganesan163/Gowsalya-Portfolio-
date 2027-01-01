'use client';

import { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface MotionRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function MotionReveal({ children, delay = 0, className }: MotionRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.08 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MaskReveal({ children, delay = 0, className }: MotionRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className ?? ''}`}>
      <motion.div
        initial={{ y: 36, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: false, amount: 0.08 }}
        transition={{ duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface SectionHeadingProps {
  id: string;
  lineOne: string;
  lineTwo: string;
  inline?: boolean;
  delay?: number;
  className?: string;
}

/**
 * Shared Barlow Condensed Black Italic heading matching Featured Work across all sections.
 */
export function SectionHeading({
  id,
  lineOne,
  lineTwo,
  inline = false,
  delay = 0.06,
  className,
}: SectionHeadingProps) {
  return (
    <MaskReveal delay={delay} className={className}>
      <h2
        id={id}
        className="font-display font-black italic uppercase leading-[0.88] tracking-[-0.02em] text-[#F5F3FA]"
        style={{ fontWeight: 900, fontSize: 'clamp(3rem, 6vw, 5.25rem)' }}
      >
        {inline ? (
          <>
            <span className="text-[#F5F3FA]">{lineOne} </span>
            <span
              className="text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(180deg, #C4B5FD 0%, #A855F7 48%, #8B5CF6 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
              }}
            >
              {lineTwo}
            </span>
          </>
        ) : (
          <>
            <span className="block text-[#F5F3FA]">{lineOne}</span>
            <span
              className="block text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(180deg, #C4B5FD 0%, #A855F7 48%, #8B5CF6 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
              }}
            >
              {lineTwo}
            </span>
          </>
        )}
      </h2>
    </MaskReveal>
  );
}

export function GoldDivider() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div aria-hidden="true" className="mx-auto max-w-[1280px] px-6 lg:px-12">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#8B5CF6]/30 to-transparent" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="mx-auto max-w-[1280px] px-6 lg:px-12">
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="h-px w-full origin-center bg-gradient-to-r from-transparent via-[#8B5CF6]/35 to-transparent"
      />
    </div>
  );
}
