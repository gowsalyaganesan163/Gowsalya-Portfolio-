'use client';

import { MouseEvent, ReactNode, useEffect, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';

interface InteractiveGlassCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  tiltMax?: number;
  as?: 'div' | 'article';
  id?: string;
}

export function InteractiveGlassCard({
  children,
  className = '',
  delay = 0,
  tiltMax = 4,
  as = 'div',
  id,
}: InteractiveGlassCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      setFinePointer(window.matchMedia('(pointer: fine)').matches);
    }
  }, []);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  const smoothX = useSpring(mx, { stiffness: 200, damping: 24 });
  const smoothY = useSpring(my, { stiffness: 200, damping: 24 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-tiltMax, tiltMax]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [tiltMax, -tiltMax]);
  const highlightBg = useMotionTemplate`radial-gradient(380px circle at ${spotX}% ${spotY}%, rgba(139, 92, 246, 0.16), transparent 62%)`;

  const handlePointerMove = (e: MouseEvent<HTMLElement>) => {
    if (!finePointer || prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    mx.set(nx - 0.5);
    my.set(ny - 0.5);
    spotX.set(nx * 100);
    spotY.set(ny * 100);
  };

  const handlePointerLeave = () => {
    mx.set(0);
    my.set(0);
    spotX.set(50);
    spotY.set(50);
  };

  const MotionTag = as === 'article' ? motion.article : motion.div;

  return (
    <MotionTag
      id={id}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.08 }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        finePointer && !prefersReducedMotion
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={`glass-surface luxury-sweep group relative overflow-hidden rounded-2xl transition-colors duration-300 hover:border-[#8B5CF6]/65 hover:shadow-[0_24px_56px_-18px_rgba(139,92,246,0.28)] ${className}`}
    >
      {finePointer && !prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: highlightBg }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
      <div className="relative z-10">{children}</div>
    </MotionTag>
  );
}
