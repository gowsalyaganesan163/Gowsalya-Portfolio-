import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Github, Search, X } from 'lucide-react';
import { ARCHIVE_PROJECTS, PROJECTS } from '../data/projectsData';
import { PortfolioProject, ProjectCategory } from '../types/portfolio';
import { ProjectDetailModal } from '../components/ProjectDetailModal';

const CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Machine Learning',
  'Data Science & Analytics',
  'Automation & Tooling',
  'Deep Learning',
  'NLP & RAG',
];

export function ProjectsArchivePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [includeFeatured, setIncludeFeatured] = useState(false);
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const baseList = includeFeatured ? PROJECTS : ARCHIVE_PROJECTS;

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return baseList.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      const inTitle = project.title.toLowerCase().includes(query);
      const inDesc = project.description.toLowerCase().includes(query);
      const inTech = project.technologies.some((t) =>
        t.toLowerCase().includes(query),
      );
      return inTitle || inDesc || inTech;
    });
  }, [baseList, searchQuery, selectedCategory]);

  return (
    <main id="main-content" className="min-h-screen bg-[#0A0A0C] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#26262E] pb-8">
          <Link
            to="/#projects"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#D17B56] transition-colors hover:text-[#F5F1EA]"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            Back to Featured Projects
          </Link>

          <h1 className="mt-5 font-display text-3xl text-[#F5F1EA] sm:text-4xl">
            Project Archive
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A9A49D] sm:text-base">
            Additional Machine Learning, Data Science, SQL, and Python automation
            projects from my GitHub repositories.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="mt-8 space-y-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#76716B]"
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
                className="w-full border border-[#26262E] bg-[#111114] py-2.5 pl-10 pr-9 text-sm text-[#F5F1EA] placeholder-[#76716B]/70 transition-colors focus:border-[#D17B56]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#76716B] hover:text-[#F5F1EA]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs text-[#A9A49D]">
              <input
                type="checkbox"
                checked={includeFeatured}
                onChange={(e) => setIncludeFeatured(e.target.checked)}
                className="h-4 w-4 border-[#26262E] bg-[#111114] accent-[#D17B56]"
              />
              Include 6 featured projects (show all {PROJECTS.length})
            </label>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? 'border border-[#D17B56] bg-[#D17B56] text-[#0A0A0C]'
                      : 'border border-[#26262E] bg-[#111114] text-[#A9A49D] hover:border-[#D17B56]/60 hover:text-[#F5F1EA]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results count */}
        <p className="mt-6 font-mono text-xs text-[#76716B]">
          Showing {filteredProjects.length} of {baseList.length} projects
        </p>

        {/* Project Grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-8 border border-[#26262E] bg-[#111114] p-10 text-center">
            <p className="font-display text-lg text-[#F5F1EA]">
              No matching projects found
            </p>
            <p className="mt-2 text-sm text-[#A9A49D]">
              Try clearing your search term or selecting a different category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-5 bg-[#D17B56] px-4 py-2 text-xs font-semibold text-[#0A0A0C] hover:bg-[#E6A17E]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                transition={{ duration: 0.22 }}
                className="group flex flex-col border border-[#26262E] bg-[#111114] p-6 transition-colors duration-200 hover:border-[#D17B56]/60"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#D17B56]">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="border border-[#D17B56]/35 bg-[#0A0A0C] px-2 py-0.5 font-mono text-[10px] text-[#E6A17E]">
                      Featured
                    </span>
                  )}
                </div>

                <h2 className="mt-3 font-display text-xl text-[#F5F1EA]">
                  {project.title}
                </h2>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#A9A49D]">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#26262E] bg-[#0A0A0C] px-2 py-0.5 font-mono text-[11px] text-[#F5F1EA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#26262E] pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 bg-[#D17B56] px-3 py-1.5 text-xs font-semibold text-[#0A0A0C] transition-colors hover:bg-[#E6A17E] active:translate-y-px"
                  >
                    Details
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>

                  {project.repositoryUrl && (
                    <a
                      href={project.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link-underline inline-flex items-center gap-1.5 text-xs font-medium text-[#A9A49D] transition-colors hover:text-[#F5F1EA]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      GitHub
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </main>
  );
}
