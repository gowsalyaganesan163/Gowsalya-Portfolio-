'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';
import { EDUCATION_ENTRIES, EXPERIENCE_ENTRIES } from '@/data/portfolioData';
import { InteractiveGlassCard } from './InteractiveGlassCard';
import { MotionReveal, SectionHeading } from './MotionReveal';

export function ExperienceEducationSection() {
  const prefersReducedMotion = useReducedMotion();
  const journeyRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ['start 85%', 'end 65%'],
  });

  return (
    <section
      id="experience"
      aria-labelledby="journey-heading"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
        <div className="border-b border-[rgba(196,181,253,0.16)] pb-8">
          <MotionReveal>
            <p className="text-sm font-medium text-[#C4B5FD]">
              04 / Experience &amp; Education
            </p>
          </MotionReveal>
          <SectionHeading
            id="journey-heading"
            lineOne="MY"
            lineTwo="JOURNEY."
            inline
            delay={0.06}
            className="mt-3"
          />
        </div>

        {/* Flowing Timeline */}
        <div ref={journeyRef} className="relative mt-14">
          {/* Desktop curved red SVG path that draws as user scrolls */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 320"
            className="pointer-events-none absolute inset-x-0 top-6 hidden h-[320px] w-full lg:block"
            preserveAspectRatio="none"
          >
            <path
              d="M 40 160 C 260 30, 480 290, 960 140"
              fill="none"
              stroke="rgba(196,181,253,0.12)"
              strokeWidth="2"
            />
            {prefersReducedMotion ? (
              <path
                d="M 40 160 C 260 30, 480 290, 960 140"
                fill="none"
                stroke="#8B5CF6"
                strokeWidth="2.5"
              />
            ) : (
              <>
                <motion.path
                  id="journey-curve"
                  d="M 40 160 C 260 30, 480 290, 960 140"
                  fill="none"
                  stroke="#8B5CF6"
                  strokeWidth="2.5"
                  style={{ pathLength: scrollYProgress }}
                />
                {/* Repeating light orb gliding smoothly along the timeline curve */}
                <circle r="4.5" fill="#C4B5FD" opacity="0.9">
                  <animateMotion
                    dur="9s"
                    repeatCount="indefinite"
                    path="M 40 160 C 260 30, 480 290, 960 140"
                  />
                </circle>
              </>
            )}
          </svg>

          {/* Mobile clean vertical timeline line */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-3 top-4 w-px bg-[#8B5CF6]/40 lg:hidden"
          />

          <div className="relative grid gap-10 pl-10 lg:grid-cols-2 lg:gap-12 lg:pl-0">
            {/* Milestone 1: Education (2021-2025) */}
            {EDUCATION_ENTRIES.map((edu, idx) => (
              <InteractiveGlassCard
                key={`edu-${idx}`}
                id="education"
                as="article"
                delay={0.08}
                className="p-6 sm:p-8"
              >
                {/* Milestone marker with gentle pulsing reflection */}
                <span
                  aria-hidden="true"
                  className="animate-timeline-pulse absolute -left-[34px] top-8 h-3.5 w-3.5 rounded-full border-2 border-[#8B5CF6] bg-[#08080D] shadow-[0_0_14px_rgba(139,92,246,0.75)] lg:-top-2 lg:left-8"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#C4B5FD]">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    Education
                  </span>
                  <span className="rounded-full border border-[#8B5CF6]/40 bg-[#21182F] px-3 py-0.5 text-xs font-medium text-[#F5F3FA]">
                    {edu.period}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-bold text-[#F5F3FA]">
                  {edu.degree}
                </h3>
                <div className="my-4 h-px w-16 bg-[#8B5CF6]/60" aria-hidden="true" />
                <p className="text-base leading-relaxed text-[#B2AABD]">
                  {edu.institution}
                </p>
              </InteractiveGlassCard>
            ))}

            {/* Milestone 2: AI/ML Internship */}
            {EXPERIENCE_ENTRIES.map((exp, idx) => (
              <InteractiveGlassCard
                key={`exp-${idx}`}
                as="article"
                delay={0.16}
                className="p-6 sm:p-8 lg:mt-16"
              >
                <span
                  aria-hidden="true"
                  className="animate-timeline-pulse absolute -left-[34px] top-8 h-3.5 w-3.5 rounded-full border-2 border-[#8B5CF6] bg-[#08080D] shadow-[0_0_14px_rgba(139,92,246,0.75)] lg:-top-2 lg:right-8 lg:left-auto"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#C4B5FD]">
                    <Briefcase className="h-4 w-4" aria-hidden="true" />
                    Internship
                  </span>
                  <span className="rounded-full border border-[#8B5CF6]/40 bg-[#21182F] px-3 py-0.5 text-xs font-medium text-[#F5F3FA]">
                    Duration: {exp.duration}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-bold text-[#F5F3FA]">
                  {exp.role}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#B2AABD]">
                  {exp.description}
                </p>
              </InteractiveGlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
