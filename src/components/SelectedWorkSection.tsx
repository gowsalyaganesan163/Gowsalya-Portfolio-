'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Github, Search, X } from 'lucide-react';
import {
  ARCHIVE_PROJECTS,
  FEATURED_PROJECTS,
  PROJECT_CATEGORIES,
  PROJECTS,
} from '@/data/projectsData';
import { PortfolioProject, ProjectCategory } from '@/types/portfolio';
import { OrbitProjectShowcase } from './OrbitProjectShowcase';
import { ProjectDetailModal } from './ProjectDetailModal';
import { InteractiveGlassCard } from './InteractiveGlassCard';
import { ProjectDiagram } from './ProjectDiagram';
import { MotionReveal, SectionHeading } from './MotionReveal';

type OrbitFilter = 'All Projects' | ProjectCategory;

const ARCHIVE_CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  ...PROJECT_CATEGORIES.filter((cat) =>
    ARCHIVE_PROJECTS.some((p) => p.category === cat),
  ),
];

export function SelectedWorkSection() {
  const [selectedCategory, setSelectedCategory] = useState<OrbitFilter>('All Projects');
  const [orbitSearch, setOrbitSearch] = useState('');
  const [showOtherProjects, setShowOtherProjects] = useState(false);
  const [archiveCategory, setArchiveCategory] = useState<'All' | ProjectCategory>('All');
  const [archiveSearch, setArchiveSearch] = useState('');
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      'All Projects': FEATURED_PROJECTS.length,
    };
    for (const cat of PROJECT_CATEGORIES) {
      counts[cat] = PROJECTS.filter((p) => p.category === cat).length;
    }
    return counts;
  }, []);

  const orbitProjects = useMemo(() => {
    const q = orbitSearch.trim().toLowerCase();
    const base =
      selectedCategory === 'All Projects'
        ? q
          ? PROJECTS
          : FEATURED_PROJECTS
        : PROJECTS.filter((p) => p.category === selectedCategory);
    if (!q) return base;
    return base.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q)),
    );
  }, [orbitSearch, selectedCategory]);

  const filteredArchive = useMemo(() => {
    const q = archiveSearch.trim().toLowerCase();
    return ARCHIVE_PROJECTS.filter((p) => {
      if (archiveCategory !== 'All' && p.category !== archiveCategory) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [archiveCategory, archiveSearch]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-16 overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      {/* Slowly drifting violet ambient lighting */}
      <div
        aria-hidden="true"
        className="ambient-burgundy-two pointer-events-none absolute -right-24 top-16 h-[440px] w-[440px] rounded-full opacity-65"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.14) 0%, rgba(33,24,47,0.5) 48%, transparent 74%)',
        }}
      />

      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[rgba(196,181,253,0.16)] pb-8 md:flex-row md:items-end">
          <div>
            <MotionReveal>
              <p className="text-sm font-medium text-[#C4B5FD]">
                02 / Featured Work
              </p>
            </MotionReveal>
            <SectionHeading
              id="projects-heading"
              lineOne="THINGS I'VE"
              lineTwo="BUILT."
              delay={0.06}
              className="mt-3"
            />
            <MotionReveal delay={0.12}>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#B2AABD] sm:text-base">
                Six featured systems in 3D elliptical orbit, with category orbits across all {PROJECTS.length} projects.
              </p>
            </MotionReveal>
          </div>

          <MotionReveal delay={0.14}>
            <Link
              href="/projects"
              className="glass-surface group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[#F5F3FA] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8B5CF6]"
            >
              Explore All Projects
              <ArrowRight
                className="h-4 w-4 text-[#8B5CF6] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </MotionReveal>
        </div>

        {/* Search + Category Filter Bar — All Projects (6) + 7 categories, all rendered in 3D orbit */}
        <MotionReveal delay={0.16}>
          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-xs">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B2AABD]"
                aria-hidden="true"
              />
              <label htmlFor="orbit-project-search" className="sr-only">
                Search projects by title or technology
              </label>
              <input
                id="orbit-project-search"
                type="search"
                value={orbitSearch}
                onChange={(e) => setOrbitSearch(e.target.value)}
                placeholder="Search title or technology..."
                className="w-full rounded-full border border-[rgba(196,181,253,0.18)] bg-[#111019] py-2 pl-10 pr-9 text-xs text-[#F5F3FA] placeholder-[#B2AABD]/60 focus:border-[#8B5CF6] sm:text-sm"
              />
              {orbitSearch && (
                <button
                  type="button"
                  onClick={() => setOrbitSearch('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B2AABD] hover:text-[#F5F3FA]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="Filter 3D orbit by category"
              className="flex flex-wrap gap-2"
            >
              {(['All Projects', ...PROJECT_CATEGORIES] as OrbitFilter[]).map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={active}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'text-[#F5F3FA]'
                        : 'border border-[rgba(196,181,253,0.16)] bg-[#111019] text-[#B2AABD] hover:border-[#8B5CF6]/55 hover:text-[#F5F3FA]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={
                          prefersReducedMotion ? undefined : 'featured-violet-pill'
                        }
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[#8B5CF6]"
                      />
                    )}
                    <span className="relative z-10">
                      {category} ({categoryCounts[category]})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </MotionReveal>

        {/* Smoothly transitioning 3D Orbit for All Projects (6) and every category */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedCategory}-${orbitSearch}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {orbitProjects.length === 0 ? (
              <div className="glass-surface mt-8 rounded-2xl p-10 text-center">
                <p className="text-sm text-[#B2AABD]">
                  No projects matched &ldquo;{orbitSearch}&rdquo;.
                </p>
              </div>
            ) : (
              <OrbitProjectShowcase
                projects={orbitProjects}
                onSelect={setSelectedProject}
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Stylish Violet Glass Checkbox: Show Other Projects (15 archive projects) */}
        <div className="mt-8 flex justify-center">
          <label className="glass-surface inline-flex cursor-pointer items-center gap-3 rounded-full px-5 py-2.5 text-sm font-medium text-[#F5F3FA] transition-colors hover:border-[#8B5CF6]/70">
            <input
              type="checkbox"
              checked={showOtherProjects}
              onChange={(e) => setShowOtherProjects(e.target.checked)}
              className="sr-only"
            />
            <span
              aria-hidden="true"
              className={`flex h-5 w-5 items-center justify-center rounded-md border transition-colors ${
                showOtherProjects
                  ? 'border-[#8B5CF6] bg-[#8B5CF6] text-[#F5F3FA]'
                  : 'border-[rgba(196,181,253,0.3)] bg-[#08080D]'
              }`}
            >
              {showOtherProjects && <Check className="h-3.5 w-3.5" />}
            </span>
            <span>Show Other Projects ({ARCHIVE_PROJECTS.length})</span>
          </label>
        </div>

        {/* Expandable 15-Project Archive Gallery */}
        <AnimatePresence>
          {showOtherProjects && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-8 border-t border-[rgba(196,181,253,0.16)] pt-8">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="relative w-full lg:max-w-sm">
                    <Search
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B2AABD]"
                      aria-hidden="true"
                    />
                    <label htmlFor="other-projects-search" className="sr-only">
                      Search other projects by title or technology
                    </label>
                    <input
                      id="other-projects-search"
                      type="search"
                      value={archiveSearch}
                      onChange={(e) => setArchiveSearch(e.target.value)}
                      placeholder="Search other projects or technologies..."
                      className="w-full rounded-full border border-[rgba(196,181,253,0.18)] bg-[#111019] py-2 pl-10 pr-9 text-xs text-[#F5F3FA] placeholder-[#B2AABD]/60 focus:border-[#8B5CF6] sm:text-sm"
                    />
                    {archiveSearch && (
                      <button
                        type="button"
                        onClick={() => setArchiveSearch('')}
                        aria-label="Clear search"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B2AABD] hover:text-[#F5F3FA]"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  <div
                    role="group"
                    aria-label="Filter other projects by category"
                    className="flex flex-wrap gap-2"
                  >
                    {ARCHIVE_CATEGORIES.map((cat) => {
                      const active = archiveCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setArchiveCategory(cat)}
                          aria-pressed={active}
                          className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                            active
                              ? 'bg-[#8B5CF6] text-[#F5F3FA]'
                              : 'border border-[rgba(196,181,253,0.16)] bg-[#111019] text-[#B2AABD] hover:border-[#8B5CF6]/55 hover:text-[#F5F3FA]'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <p className="mt-4 text-xs font-medium text-[#B2AABD]">
                  Showing {filteredArchive.length} of {ARCHIVE_PROJECTS.length} additional projects
                </p>

                <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredArchive.map((project, idx) => (
                    <InteractiveGlassCard
                      key={project.id}
                      as="article"
                      delay={(idx % 3) * 0.04}
                      className="flex flex-col"
                    >
                      <div className="relative aspect-[16/9] overflow-hidden border-b border-[rgba(196,181,253,0.12)] bg-[#08080D]">
                        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.05]">
                          <ProjectDiagram
                            kind={project.visualKind}
                            title={project.title}
                          />
                        </div>
                        <span className="absolute left-3.5 top-3 rounded-full border border-[rgba(196,181,253,0.18)] bg-[#08080D]/85 px-2.5 py-0.5 text-[11px] font-medium text-[#C4B5FD]">
                          {project.category}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        <h3 className="text-lg font-bold leading-snug text-[#F5F3FA]">
                          {project.title}
                        </h3>
                        <p className="mt-2 flex-1 text-xs leading-relaxed text-[#B2AABD] sm:text-sm">
                          {project.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-[rgba(196,181,253,0.14)] bg-[#08080D]/90 px-2 py-0.5 text-[11px] font-medium text-[#F5F3FA]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-[rgba(196,181,253,0.12)] pt-4">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#8B5CF6] px-4 py-2 text-xs font-semibold text-[#F5F3FA] transition-colors hover:bg-[#C4B5FD] hover:text-[#08080D]"
                          >
                            Project Details
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          {project.repositoryUrl && (
                            <a
                              href={project.repositoryUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="crimson-underline inline-flex items-center gap-1.5 text-xs font-medium text-[#B2AABD] hover:text-[#F5F3FA]"
                            >
                              <Github className="h-3.5 w-3.5 text-[#C4B5FD]" aria-hidden="true" />
                              View Code
                            </a>
                          )}
                        </div>
                      </div>
                    </InteractiveGlassCard>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
