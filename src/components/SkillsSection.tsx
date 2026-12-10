import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SkillProficiency } from '../types/portfolio';
import { Reveal } from './Reveal';

type ProficiencyFilter = 'ALL' | SkillProficiency;

const FILTER_OPTIONS: { value: ProficiencyFilter; label: string }[] = [
  { value: 'ALL', label: 'All Skills' },
  { value: 'INTERMEDIATE', label: 'Intermediate' },
  { value: 'BEGINNER', label: 'Beginner' },
];

export function SkillsSection() {
  const [filter, setFilter] = useState<ProficiencyFilter>('ALL');
  const prefersReducedMotion = useReducedMotion();

  const visibleCategories = SKILL_CATEGORIES.map((cat) => ({
    ...cat,
    skills:
      filter === 'ALL'
        ? cat.skills
        : cat.skills.filter((s) => s.proficiency === filter),
  })).filter((cat) => cat.skills.length > 0);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 bg-transparent py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#26262E] pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#D17B56]">
                02 / Technical Skills
              </p>
              <h2
                id="skills-heading"
                className="mt-3 font-display text-3xl text-[#F5F1EA] sm:text-4xl"
              >
                Capabilities &amp; Foundations
              </h2>
            </div>

            <div className="flex flex-col items-start gap-3 md:items-end">
              <div
                role="group"
                aria-label="Filter skills by proficiency"
                className="inline-flex border border-[#26262E] bg-[#111114] p-1"
              >
                {FILTER_OPTIONS.map((option) => {
                  const active = filter === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setFilter(option.value)}
                      aria-pressed={active}
                      className={`relative px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'text-[#0A0A0C]'
                          : 'text-[#A9A49D] hover:text-[#F5F1EA]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId={prefersReducedMotion ? undefined : 'skills-filter-bg'}
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute inset-0 bg-[#D17B56]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{option.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#A9A49D]">
                <span className="inline-flex items-center gap-2">
                  <span className="border border-[#D17B56]/40 bg-[#D17B56]/12 px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[#E6A17E]">
                    INTERMEDIATE
                  </span>
                  Applied in projects
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="border border-[#26262E] bg-[#17171C] px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[#A9A49D]">
                    BEGINNER
                  </span>
                  Foundational &amp; growing
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: (idx % 3) * 0.05 }}
              className="border-t-2 border-[#D17B56]/75 pt-4"
            >
              <div className="flex items-baseline justify-between pb-3">
                <h3 className="font-display text-xl text-[#F5F1EA]">
                  {category.title}
                </h3>
                <span className="font-mono text-[11px] text-[#76716B]">
                  {category.skills.length}
                </span>
              </div>

              <ul className="divide-y divide-[#26262E]">
                {category.skills.map((skill) => {
                  const isIntermediate = skill.proficiency === 'INTERMEDIATE';
                  return (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-3 py-2.5 text-sm transition-colors hover:bg-[#17171C]/60"
                    >
                      <span className="flex items-center gap-2 font-medium text-[#F5F1EA]">
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${
                            isIntermediate ? 'bg-[#D17B56]' : 'bg-[#76716B]'
                          }`}
                        />
                        {skill.name}
                      </span>
                      <span
                        className={`shrink-0 px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider ${
                          isIntermediate
                            ? 'border border-[#D17B56]/35 bg-[#D17B56]/10 text-[#E6A17E]'
                            : 'border border-[#26262E] bg-[#17171C] text-[#A9A49D]'
                        }`}
                      >
                        {skill.proficiency}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
