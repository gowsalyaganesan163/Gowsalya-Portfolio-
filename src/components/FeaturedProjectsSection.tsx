import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { ARCHIVE_PROJECTS, FEATURED_PROJECTS } from '../data/projectsData';
import { PortfolioProject, ProjectCategory } from '../types/portfolio';
import { ProjectVisual } from './ProjectVisual';
import { ProjectDetailModal } from './ProjectDetailModal';
import { Reveal } from './Reveal';

const FEATURED_CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Deep Learning',
  'NLP & RAG',
  'Machine Learning',
  'Data Science & Analytics',
];

export function FeaturedProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredFeatured = useMemo(() => {
    if (selectedCategory === 'All') return FEATURED_PROJECTS;
    return FEATURED_PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 bg-gradient-to-b from-transparent via-[#111114]/70 to-transparent py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-[#26262E] pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#D17B56]">
                03 / Featured Projects
              </p>
              <h2
                id="projects-heading"
                className="mt-3 font-display text-3xl text-[#F5F1EA] sm:text-4xl"
              >
                Selected Applied Systems
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#A9A49D] sm:text-base">
                Six core projects spanning Deep Learning, NLP, Hybrid RAG,
                Generative Models, and Spatial Clustering.
              </p>
            </div>

            <Link
              to="/projects"
              className="group inline-flex shrink-0 items-center gap-2 self-start border border-[#26262E] bg-[#17171C] px-4 py-2.5 text-sm font-medium text-[#F5F1EA] transition-colors hover:border-[#D17B56] hover:text-[#E6A17E] md:self-auto"
            >
              View Project Archive ({ARCHIVE_PROJECTS.length} more)
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div
            role="group"
            aria-label="Filter featured projects by domain"
            className="mt-6 flex flex-wrap gap-2"
          >
            {FEATURED_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`relative px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'text-[#0A0A0C]'
                      : 'border border-[#26262E] bg-[#17171C] text-[#A9A49D] hover:border-[#D17B56]/60 hover:text-[#F5F1EA]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : 'featured-filter-bg'}
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 bg-[#D17B56]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {filteredFeatured.map((project, index) => {
            const isLead = selectedCategory === 'All' && index === 0;
            return (
              <motion.article
                key={project.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className={`group flex h-full flex-col border border-[#26262E] bg-[#17171C] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.75)] transition-colors duration-300 hover:border-[#D17B56]/65 ${
                  isLead ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
                }`}
              >
                {/* Project-specific conceptual SVG plate */}
                <div
                  className={`relative overflow-hidden border-b border-[#26262E] bg-[#0A0A0C] ${
                    isLead
                      ? 'aspect-[16/9] md:col-span-6 md:aspect-auto md:border-b-0 md:border-r'
                      : 'aspect-[16/9] w-full'
                  }`}
                >
                  <ProjectVisual kind={project.visualKind} title={project.title} />
                  <span className="absolute right-3 top-3 border border-[#26262E] bg-[#0A0A0C]/90 px-2 py-0.5 font-mono text-[10px] text-[#A9A49D]">
                    {project.category}
                  </span>
                </div>

                <div
                  className={`flex flex-1 flex-col p-6 sm:p-7 ${
                    isLead ? 'md:col-span-6' : ''
                  }`}
                >
                  <h3 className="font-display text-2xl text-[#F5F1EA]">
                    {project.title}
                  </h3>

                  {project.reportedResult && (
                    <p className="mt-2.5 inline-flex self-start border border-[#D17B56]/35 bg-[#0A0A0C] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#E6A17E]">
                      {project.reportedResult}
                    </p>
                  )}

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#A9A49D] sm:text-[15px]">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#26262E] bg-[#0A0A0C] px-2 py-0.5 font-mono text-[11px] text-[#F5F1EA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#26262E] pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 bg-[#D17B56] px-3.5 py-2 text-xs font-semibold text-[#0A0A0C] transition-colors hover:bg-[#E6A17E] active:translate-y-px"
                    >
                      Project Details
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
                        Source Code
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
