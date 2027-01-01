'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Github, Search, X } from 'lucide-react';
import { ARCHIVE_PROJECTS, PROJECT_CATEGORIES, PROJECTS } from '@/data/projectsData';
import { PortfolioProject, ProjectCategory } from '@/types/portfolio';
import { AmbientBackground } from '@/components/AmbientBackground';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ProjectDetailModal } from '@/components/ProjectDetailModal';

const CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  ...PROJECT_CATEGORIES,
];

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [includeFeatured, setIncludeFeatured] = useState(true);
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const baseList = includeFeatured ? PROJECTS : ARCHIVE_PROJECTS;

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return baseList.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [baseList, searchQuery, selectedCategory]);

  return (
    <div className="relative min-h-screen bg-[#08080D] text-[#F5F3FA]">
      <AmbientBackground />
      <SiteHeader />

      <main id="main-content" className="relative z-10 mx-auto max-w-[1280px] px-6 py-14 lg:px-12 lg:py-20">
        <Link
          href="/#projects"
          className="crimson-underline inline-flex items-center gap-2 font-mono-label text-xs uppercase tracking-wider text-[#C4B5FD]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Featured Projects
        </Link>

        <h1 className="mt-5 font-display text-5xl italic uppercase text-[#F5F3FA] sm:text-6xl">
          PROJECT <span className="text-[#8B5CF6]">ARCHIVE.</span>
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[#B2AABD]">
          Additional Machine Learning, Data Science, SQL, and Python automation repositories.
        </p>

        {/* Search & Filter */}
        <div className="mt-8 space-y-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B2AABD]"
                aria-hidden="true"
              />
              <label htmlFor="archive-search" className="sr-only">
                Search projects by title or technology
              </label>
              <input
                id="archive-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title or technology (e.g. Python, SQL, PCA)..."
                className="w-full rounded-full border border-[rgba(196,181,253,0.18)] bg-[#111019] py-2.5 pl-10 pr-9 text-sm text-[#F5F3FA] placeholder-[#B2AABD]/60 focus:border-[#8B5CF6]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B2AABD] hover:text-[#F5F3FA]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs text-[#B2AABD]">
              <input
                type="checkbox"
                checked={includeFeatured}
                onChange={(e) => setIncludeFeatured(e.target.checked)}
                className="h-4 w-4 rounded border-white/20 bg-[#111019] accent-[#8B5CF6]"
              />
              Include 6 featured projects (show all {PROJECTS.length})
            </label>
          </div>

          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={active}
                  className={`rounded-full px-3.5 py-1.5 font-mono-label text-[11px] uppercase tracking-wider transition-colors ${
                    active
                      ? 'bg-[#8B5CF6] font-semibold text-[#F5F3FA]'
                      : 'border border-[rgba(196,181,253,0.16)] bg-[#111019] text-[#B2AABD] hover:border-[#8B5CF6]/60 hover:text-[#F5F3FA]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-6 font-mono-label text-xs uppercase tracking-wider text-[#B2AABD]">
          Showing {filtered.length} of {baseList.length} projects
        </p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <motion.article
              key={project.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.25 }}
              className="group flex flex-col rounded-2xl border border-[rgba(196,181,253,0.16)] bg-[#111019]/90 p-6 transition-colors hover:border-[#8B5CF6]/65"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#C4B5FD]">
                  {project.category}
                </span>
                {project.featured && (
                  <span className="rounded-full border border-[#8B5CF6]/35 bg-[#21182F] px-2.5 py-0.5 font-mono-label text-[10px] uppercase text-[#F5F3FA]">
                    Featured
                  </span>
                )}
              </div>

              <h2 className="mt-3 font-display text-2xl italic uppercase leading-snug text-[#F5F3FA] transition-colors group-hover:text-[#C4B5FD]">
                {project.title}
              </h2>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#B2AABD]">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[rgba(196,181,253,0.14)] bg-[#08080D] px-2 py-0.5 font-mono-label text-[11px] text-[#F5F3FA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-[rgba(196,181,253,0.12)] pt-4">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#8B5CF6] px-3.5 py-1.5 text-xs font-semibold text-[#F5F3FA] transition-colors hover:bg-[#C4B5FD]"
                >
                  Project Details
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                {project.repositoryUrl && (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="crimson-underline inline-flex items-center gap-1.5 font-mono-label text-xs uppercase text-[#B2AABD] hover:text-[#F5F3FA]"
                  >
                    <Github className="h-3.5 w-3.5 text-[#C4B5FD]" aria-hidden="true" />
                    View Code
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </main>

      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
      <SiteFooter />
    </div>
  );
}
