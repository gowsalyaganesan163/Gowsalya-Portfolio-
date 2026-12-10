import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Github, Sparkles, X } from 'lucide-react';
import { PortfolioProject } from '../types/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectDetailModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#26262E] bg-[#111114] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#26262E] pb-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#D17B56]">
                  {project.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-2xl text-[#F5F1EA]"
                >
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="mt-1 text-sm text-[#A9A49D]">{project.subtitle}</p>
                )}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="border border-[#26262E] bg-[#17171C] p-2 text-[#A9A49D] transition-colors hover:border-[#D17B56] hover:text-[#F5F1EA]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {project.visualKind !== 'archive-default' && (
              <div className="mt-5 overflow-hidden border border-[#26262E]">
                <div className="aspect-[16/9] w-full">
                  <ProjectVisual kind={project.visualKind} title={project.title} />
                </div>
                <div className="border-t border-[#26262E] bg-[#0A0A0C] px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#76716B]">
                  Architecture schematic · Conceptual illustration
                </div>
              </div>
            )}

            <div className="mt-6 space-y-6">
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#76716B]">
                  Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#F5F1EA] sm:text-base">
                  {project.description}
                </p>
              </div>

              {project.reportedResult && (
                <div className="flex items-center gap-2.5 border border-[#D17B56]/35 bg-[#17171C] px-4 py-3">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#D17B56]" aria-hidden="true" />
                  <p className="text-sm font-medium text-[#F5F1EA]">
                    Reported Result:{' '}
                    <span className="font-semibold text-[#E6A17E]">
                      {project.reportedResult}
                    </span>
                  </p>
                </div>
              )}

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#76716B]">
                  Key Features
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {project.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#A9A49D]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#D17B56]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#76716B]">
                  Technologies
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#26262E] bg-[#17171C] px-2.5 py-1 font-mono text-xs text-[#F5F1EA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#26262E] pt-5">
              {project.repositoryUrl ? (
                <a
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#D17B56] px-4 py-2 text-sm font-semibold text-[#0A0A0C] transition-colors hover:bg-[#E6A17E]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  View Source on GitHub
                </a>
              ) : (
                <span className="font-mono text-xs text-[#76716B]">
                  Repository link not supplied
                </span>
              )}

              <button
                type="button"
                onClick={onClose}
                className="border border-[#26262E] bg-[#17171C] px-4 py-2 text-sm font-medium text-[#F5F1EA] transition-colors hover:border-[#D17B56]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
