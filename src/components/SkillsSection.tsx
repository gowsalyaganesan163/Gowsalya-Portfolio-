'use client';

import { MouseEvent, useEffect, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { SKILL_CATEGORIES } from '@/data/portfolioData';
import { SkillCategory, SkillProficiency } from '@/types/portfolio';
import { MotionReveal, SectionHeading } from './MotionReveal';

type ProficiencyFilter = 'ALL' | SkillProficiency;

const FILTER_OPTIONS: { value: ProficiencyFilter; label: string }[] = [
  { value: 'ALL', label: 'All Skills' },
  { value: 'INTERMEDIATE', label: 'Intermediate' },
  { value: 'BEGINNER', label: 'Beginner' },
];

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  programming: 'Core scripting, querying, and data-manipulation foundations.',
  'data-science': 'Statistical reasoning, data cleaning, and exploratory workflows.',
  'machine-learning': 'Supervised and unsupervised predictive modeling techniques.',
  'deep-learning': 'Neural network architectures for vision, sequences, and generation.',
  'ai-nlp': 'Semantic embeddings, hybrid retrieval, and generative AI pipelines.',
  tools: 'Development environments, notebooks, and deployment tooling.',
  visualization: 'Communicating patterns through charts and interactive dashboards.',
};

interface ToolkitCardProps {
  category: SkillCategory & { number: string };
  index: number;
  finePointer: boolean;
  prefersReducedMotion: boolean | null;
}

function ToolkitCard({
  category,
  index,
  finePointer,
  prefersReducedMotion,
}: ToolkitCardProps) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  const smoothX = useSpring(mx, { stiffness: 200, damping: 24 });
  const smoothY = useSpring(my, { stiffness: 200, damping: 24 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);
  const highlightBg = useMotionTemplate`radial-gradient(360px circle at ${spotX}% ${spotY}%, rgba(139, 92, 246, 0.16), transparent 62%)`;

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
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

  return (
    <motion.div
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.12 }}
      whileHover={prefersReducedMotion ? undefined : { y: -5 }}
      transition={{ duration: 0.42, delay: (index % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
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
      className="glass-surface luxury-sweep group relative flex flex-col justify-between rounded-2xl p-6 transition-colors duration-300 hover:border-[#8B5CF6]/65 hover:shadow-[0_24px_54px_-18px_rgba(139,92,246,0.28)]"
    >
      {finePointer && !prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: highlightBg }}
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold text-[#C4B5FD]">
            {category.number}
          </span>
          <span className="rounded-full border border-[rgba(196,181,253,0.14)] bg-[#08080D]/70 px-2.5 py-0.5 text-[11px] font-medium text-[#B2AABD]">
            {category.skills.length} skills
          </span>
        </div>

        <h3 className="mt-3 text-xl font-bold text-[#F5F3FA]">
          {category.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#B2AABD]">
          {CATEGORY_DESCRIPTIONS[category.id] ?? 'Applied capabilities and tools.'}
        </p>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-[rgba(196,181,253,0.1)] pt-4">
          {category.skills.map((skill) => {
            const isIntermediate = skill.proficiency === 'INTERMEDIATE';
            return (
              <div
                key={skill.name}
                className="inline-flex items-center gap-2 rounded-full border border-[rgba(196,181,253,0.14)] bg-[#08080D]/75 px-3 py-1.5 text-xs transition-colors duration-200 hover:border-[#8B5CF6]/60 hover:bg-[#21182F]/70"
              >
                <span className="font-medium text-[#F5F3FA]">{skill.name}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    isIntermediate
                      ? 'bg-[#21182F] text-[#C4B5FD]'
                      : 'bg-[#171214] text-[#B2AABD]'
                  }`}
                >
                  {skill.proficiency === 'INTERMEDIATE' ? 'Intermediate' : 'Beginner'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

export function SkillsSection() {
  const [filter, setFilter] = useState<ProficiencyFilter>('ALL');
  const prefersReducedMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      setFinePointer(window.matchMedia('(pointer: fine)').matches);
    }
  }, []);

  const visibleCategories = SKILL_CATEGORIES.map((cat, idx) => ({
    ...cat,
    number: String(idx + 1).padStart(2, '0'),
    skills:
      filter === 'ALL'
        ? cat.skills
        : cat.skills.filter((s) => s.proficiency === filter),
  })).filter((cat) => cat.skills.length > 0);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      {/* Slowly drifting burgundy background lighting */}
      <div
        aria-hidden="true"
        className="ambient-burgundy-one pointer-events-none absolute -left-24 top-16 h-[420px] w-[420px] rounded-full opacity-60"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.12) 0%, rgba(33,24,47,0.45) 48%, transparent 74%)',
        }}
      />

      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[rgba(196,181,253,0.16)] pb-8 md:flex-row md:items-end">
          <div>
            <MotionReveal>
              <p className="text-sm font-medium text-[#C4B5FD]">
                04 / Capabilities
              </p>
            </MotionReveal>
            <SectionHeading
              id="skills-heading"
              lineOne="THE"
              lineTwo="TOOLKIT."
              inline
              delay={0.06}
              className="mt-3"
            />
          </div>

          <MotionReveal delay={0.12} className="flex flex-col items-start gap-4 md:items-end">
            <p className="max-w-md text-sm leading-relaxed text-[#B2AABD] md:text-right">
              Seven capability areas spanning programming, statistics, machine learning,
              deep learning, NLP, tooling, and visualization.
            </p>

            <div
              role="group"
              aria-label="Filter skills by proficiency"
              className="inline-flex rounded-full border border-[rgba(196,181,253,0.18)] bg-[#111019] p-1"
            >
              {FILTER_OPTIONS.map((option) => {
                const active = filter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setFilter(option.value)}
                    aria-pressed={active}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'text-[#F5F3FA]'
                        : 'text-[#B2AABD] hover:text-[#F5F3FA]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={prefersReducedMotion ? undefined : 'skills-red-pill'}
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[#8B5CF6]"
                      />
                    )}
                    <span className="relative z-10">{option.label}</span>
                  </button>
                );
              })}
            </div>
          </MotionReveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => (
            <ToolkitCard
              key={category.id}
              category={category}
              index={idx}
              finePointer={finePointer}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
