'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ABOUT_CONTENT } from '@/data/portfolioData';
import { InteractiveGlassCard } from './InteractiveGlassCard';
import { MotionReveal, SectionHeading } from './MotionReveal';

const ABOUT_WORD_1 = 'ABOUT'.split('');
const ABOUT_WORD_2 = 'GOWSALYA.'.split('');

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      {/* Slowly rotating dimensional geometric accent behind the editorial column */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-[340px] w-[340px] opacity-35 sm:-right-16 sm:h-[420px] sm:w-[420px]"
      >
        <svg viewBox="0 0 320 320" className="animate-slow-orbit h-full w-full">
          <defs>
            <linearGradient id="aboutRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#C4B5FD" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#21182F" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <circle
            cx="160"
            cy="160"
            r="138"
            fill="none"
            stroke="url(#aboutRingGrad)"
            strokeWidth="1.2"
            strokeDasharray="6 8"
          />
          <ellipse
            cx="160"
            cy="160"
            rx="116"
            ry="58"
            transform="rotate(-28 160 160)"
            fill="none"
            stroke="#8B5CF6"
            strokeOpacity="0.3"
            strokeWidth="1"
          />
          <circle cx="160" cy="22" r="4" fill="#C4B5FD" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <MotionReveal>
              <p className="text-sm font-medium text-[#C4B5FD]">
                01 / About Me
              </p>
            </MotionReveal>

            <SectionHeading
              id="about-heading"
              lineOne="ABOUT"
              lineTwo="GOWSALYA."
              delay={0.06}
              className="mt-4"
            />

            {/* Thin red line drawing across the section */}
            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 h-[2px] w-full max-w-[260px] origin-left bg-gradient-to-r from-[#8B5CF6] via-[#C4B5FD]/70 to-transparent"
            />

            <MotionReveal delay={0.22}>
              <p className="mt-6 text-lg font-medium text-[#F5F3FA]">
                {ABOUT_CONTENT.heading}
              </p>
              <p className="mt-2 text-xs font-medium text-[#B2AABD]">
                Coimbatore · AI &amp; Data Science Graduate
              </p>
            </MotionReveal>
          </div>

          <div className="space-y-6 lg:col-span-7">
            {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
              <MotionReveal key={idx} delay={0.1 + idx * 0.09}>
                <p className="text-base leading-[1.75] text-[#B2AABD] sm:text-[17px]">
                  {paragraph}
                </p>
              </MotionReveal>
            ))}

            <MotionReveal delay={0.32}>
              <div className="relative mt-10 grid gap-5 border-t border-[rgba(196,181,253,0.16)] pt-8 sm:grid-cols-3">
                {[
                  {
                    label: 'Core Focus',
                    value: 'Machine Learning & Deep Learning',
                  },
                  {
                    label: 'Exploration',
                    value: 'NLP, Hybrid RAG & Generative AI',
                  },
                  {
                    label: 'Career Goal',
                    value: 'Data Science & ML Engineering',
                  },
                ].map((item, idx) => (
                  <InteractiveGlassCard
                    key={item.label}
                    delay={0.08 * idx}
                    className="rounded-xl p-4"
                  >
                    <p className="text-xs font-semibold text-[#C4B5FD]">
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#F5F3FA]">
                      {item.value}
                    </p>
                  </InteractiveGlassCard>
                ))}
              </div>
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
