'use client';

import { MouseEvent, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, FileText, Github, Mail } from 'lucide-react';
import { PROFILE, RESUME_AVAILABLE, RESUME_PDF_PATH } from '@/data/portfolioData';
import { InteractiveGlassCard } from './InteractiveGlassCard';

const MARQUEE_SKILLS = [
  'Python',
  'TensorFlow',
  'PyTorch',
  'Pandas',
  'NumPy',
  'LSTM',
  'Scikit-learn',
  'Power BI',
  'SQL',
];

const HERO_HIGHLIGHT_CARDS = [
  { metric: '2021–2025', label: 'B.E. AI & Data Science' },
  { metric: '18', label: 'Public GitHub Repos' },
  { metric: '1 Month', label: 'AI / ML Internship' },
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      setFinePointer(window.matchMedia('(pointer: fine)').matches);
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const backdropScrollY = useTransform(scrollYProgress, [0, 1], [0, 44]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smoothX = useSpring(mx, { stiffness: 120, damping: 24 });
  const rimShiftX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!finePointer || prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      ref={heroRef}
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-2 pb-8 sm:pt-4 sm:pb-10 lg:pt-6 lg:pb-12"
    >
      {/* Background burgundy radial lighting */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0"
      >
        <div
          className="mx-auto h-full max-w-[1440px]"
          style={{
            background:
              'radial-gradient(ellipse 72% 58% at 50% 38%, rgba(139,92,246,0.2) 0%, rgba(33,24,47,0.68) 44%, rgba(8,8,13,0) 78%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background: 'linear-gradient(180deg, rgba(8,8,13,0) 0%, rgba(8,8,13,0.92) 100%)',
          }}
        />
      </motion.div>

      {/* Enormous continuous PORTFOLIO word (~92–94% desktop width), crisp single layer */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: backdropScrollY }}
        className="pointer-events-none relative mx-auto w-[93vw] max-w-[1440px] select-none text-center"
      >
        <motion.span
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.78, delay: 0.04, ease }}
          className={`${
            prefersReducedMotion ? '' : 'portfolio-backdrop-loop'
          } block w-full font-display font-black italic uppercase leading-[0.82] tracking-[0.035em] text-transparent`}
          style={{
            fontWeight: 900,
            fontSize: 'clamp(4.1rem, 16vw, 16rem)',
            backgroundImage:
              'linear-gradient(112deg, rgba(196,181,253,0.92) 0%, rgba(139,92,246,0.9) 28%, rgba(221,214,254,0.95) 44%, rgba(168,85,247,0.9) 62%, rgba(76,29,149,0.88) 84%, rgba(196,181,253,0.92) 100%)',
            backgroundSize: '240% 240%',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
          }}
        >
          PORTFOLIO
        </motion.span>
      </motion.div>

      <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* Three-area layered hero composition */}
        <div
          onMouseMove={handlePointerMove}
          onMouseLeave={handlePointerLeave}
          className="relative -mt-4 grid items-end gap-8 sm:-mt-10 lg:-mt-28 lg:grid-cols-12 lg:gap-6"
        >
          {/* LEFT: Greeting, Bold Warm-White Name, Headline, Introduction & Actions */}
          <div className="relative z-20 pb-2 lg:col-span-4 lg:pb-6">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease }}
              className="text-base font-medium italic text-[#F5F3FA]/85 sm:text-lg"
            >
              {PROFILE.greeting}
            </motion.p>

            <h1
              id="hero-heading"
              className="mt-1 font-display font-black italic uppercase leading-[0.86] tracking-[-0.02em]"
              style={{ fontWeight: 900 }}
            >
              <span className="block overflow-hidden">
                <motion.span
                  initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.55, delay: 0.22, ease }}
                  className="block text-[clamp(3.1rem,5.4vw,4.85rem)] text-[#F5F3FA]"
                >
                  GOWSALYA
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.55, delay: 0.32, ease }}
                  className="block text-[clamp(3.1rem,5.4vw,4.85rem)] text-transparent"
                  style={{
                    backgroundImage:
                      'linear-gradient(180deg, #C4B5FD 0%, #A855F7 45%, #8B5CF6 100%)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                  }}
                >
                  GANESAN.
                </motion.span>
              </span>
            </h1>

            <div className="mt-4 space-y-1">
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.42, ease }}
                className="text-base font-semibold text-[#F5F3FA] sm:text-lg"
              >
                AI &amp; Data Science Graduate
              </motion.p>
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5, ease }}
                className="text-sm font-semibold text-[#C4B5FD] sm:text-base"
              >
                Machine Learning &amp; Deep Learning
              </motion.p>
            </div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.58, ease }}
              className="mt-3.5 max-w-[40ch] text-sm leading-relaxed text-[#B2AABD]"
            >
              {PROFILE.intro}
            </motion.p>

            {/* Actions */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.66, ease }}
              className="mt-6 flex flex-wrap items-center gap-2.5"
            >
              <motion.a
                href="#projects"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                className="group inline-flex items-center gap-2 rounded-full bg-[#8B5CF6] px-5 py-2.5 text-sm font-semibold text-[#F5F3FA] shadow-[0_10px_28px_rgba(139,92,246,0.34)] transition-colors hover:bg-[#C4B5FD] hover:text-[#08080D]"
              >
                Explore My Work
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                className="glass-surface inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-[#F5F3FA] transition-colors hover:border-[#8B5CF6]/55 hover:text-[#C4B5FD]"
              >
                <Mail className="h-4 w-4 text-[#C4B5FD]" />
                Get in Touch
              </motion.a>

              {RESUME_AVAILABLE && (
                <motion.a
                  href={RESUME_PDF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  className="glass-surface inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-[#B2AABD] transition-colors hover:border-[#8B5CF6]/50 hover:text-[#F5F3FA]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#C4B5FD]" />
                  View Resume
                </motion.a>
              )}

              <motion.a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                className="glass-surface inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-[#B2AABD] transition-colors hover:border-[#8B5CF6]/50 hover:text-[#F5F3FA]"
              >
                <Github className="h-3.5 w-3.5 text-[#C4B5FD]" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.a>
            </motion.div>
          </div>

          {/* CENTER: Enlarged Real Portrait Cutout with 24s Violet Halo */}
          <div className="relative z-10 flex items-end justify-center lg:col-span-4">
            <div className="relative flex w-full max-w-[360px] items-end justify-center sm:max-w-[400px] lg:max-w-[430px]">
              {/* Soft looping violet halo + subtle lavender light sweep behind silhouette (never tints face) */}
              <motion.div
                aria-hidden="true"
                style={
                  finePointer && !prefersReducedMotion ? { x: rimShiftX } : undefined
                }
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [0.96, 1.05, 0.96], opacity: [0.72, 0.95, 0.72] }
                }
                transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-x-2 bottom-6 top-4 overflow-hidden rounded-full"
              >
                <div
                  className="luxury-sweep h-full w-full rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 42%, rgba(196,181,253,0.22) 0%, rgba(139,92,246,0.4) 34%, rgba(33,24,47,0.72) 56%, rgba(8,8,13,0) 78%)',
                    filter: 'blur(22px)',
                  }}
                />
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.78, delay: 0.24, ease }}
                className="relative w-full"
                style={{
                  maskImage:
                    'linear-gradient(to bottom, black 70%, rgba(0,0,0,0.6) 85%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, black 70%, rgba(0,0,0,0.6) 85%, transparent 100%)',
                }}
              >
                <Image
                  src="/images/gowsalya-cutout.png"
                  alt="Portrait of Gowsalya Ganesan, AI and Data Science Graduate"
                  width={819}
                  height={1024}
                  priority
                  sizes="(max-width: 1024px) 380px, 430px"
                  className="h-auto w-full select-none object-contain drop-shadow-[0_0_24px_rgba(139,92,246,0.28)]"
                />
              </motion.div>
            </div>
          </div>

          {/* RIGHT: Interactive Glass Panel + Compact Highlight Cards */}
          <aside
            aria-label="Education and verified portfolio highlights"
            className="relative z-20 space-y-3 pb-2 lg:col-span-4 lg:pb-6"
          >
            <InteractiveGlassCard delay={0.34} className="p-5">
              <div className="flex items-center justify-between text-[11px] font-medium text-[#B2AABD]">
                <span className="text-[#C4B5FD]">What I Do</span>
                <span>Coimbatore, India</span>
              </div>
              <p className="mt-2 text-base font-bold leading-snug text-[#F5F3FA]">
                Turning data into intelligent ML &amp; AI applications
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#B2AABD]">
                B.E. Artificial Intelligence &amp; Data Science graduate focused on Machine
                Learning, Deep Learning, NLP, and hybrid retrieval pipelines.
              </p>
            </InteractiveGlassCard>

            <div className="grid grid-cols-3 gap-2.5">
              {HERO_HIGHLIGHT_CARDS.map((card, idx) => (
                <InteractiveGlassCard
                  key={card.label}
                  delay={0.46 + idx * 0.07}
                  tiltMax={5}
                  className="rounded-xl p-3"
                >
                  <p className="font-display text-xl font-black italic leading-none text-[#F5F3FA] sm:text-2xl">
                    {card.metric}
                  </p>
                  <p className="mt-1.5 text-[11px] leading-tight text-[#B2AABD]">
                    {card.label}
                  </p>
                </InteractiveGlassCard>
              ))}
            </div>
          </aside>
        </div>
      </div>

      {/* Continuous Moving Skills Strip */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.72, ease }}
        aria-label="Technical skills marquee"
        className="relative z-20 mt-4 border-y border-[#F5F3FA]/10 bg-[#111019]/75 py-3.5 backdrop-blur-md"
      >
        <div
          className="overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
          }}
        >
          <div className="animate-tech-marquee flex items-center gap-7 px-4">
            {[...MARQUEE_SKILLS, ...MARQUEE_SKILLS, ...MARQUEE_SKILLS, ...MARQUEE_SKILLS].map(
              (skill, idx) => (
                <span
                  key={`${skill}-${idx}`}
                  className="flex shrink-0 items-center gap-7 font-display text-lg font-bold italic uppercase tracking-wide text-[#F5F3FA] sm:text-xl"
                >
                  <span>{skill}</span>
                  <span aria-hidden="true" className="text-[#8B5CF6]">
                    ·
                  </span>
                </span>
              ),
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
