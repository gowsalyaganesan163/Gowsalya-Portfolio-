'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Github, Sparkles, X } from 'lucide-react';
import { PortfolioProject } from '@/types/portfolio';
import { ProjectDiagram } from './ProjectDiagram';

interface ProjectDetailModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="glass-surface relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-[#8B5CF6]/35 p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[rgba(196,181,253,0.14)] pb-4">
              <div>
                <span className="font-mono-label text-[11px] uppercase tracking-wider text-[#C4B5FD]">
                  {project.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-3xl italic uppercase text-[#F5F3FA]"
                >
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="mt-1 text-sm text-[#B2AABD]">{project.subtitle}</p>
                )}
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="rounded-full border border-[rgba(196,181,253,0.18)] bg-[#08080D] p-2 text-[#B2AABD] transition-colors hover:border-[#8B5CF6] hover:text-[#F5F3FA]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {project.visualKind !== 'archive-default' && (
              <div className="mt-5 overflow-hidden rounded-xl border border-[rgba(196,181,253,0.16)]">
                <div className="aspect-[16/9] w-full">
                  <ProjectDiagram kind={project.visualKind} title={project.title} />
                </div>
                <div className="border-t border-[rgba(196,181,253,0.12)] bg-[#08080D] px-3 py-1.5 font-mono-label text-[10px] uppercase tracking-wider text-[#B2AABD]">
                  Conceptual Diagram · System Illustration
                </div>
              </div>
            )}

            <div className="mt-6 space-y-6">
              <div>
                <h4 className="font-mono-label text-[11px] uppercase tracking-wider text-[#C4B5FD]">
                  Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#F5F3FA] sm:text-base">
                  {project.description}
                </p>
              </div>

              {project.reportedResult && (
                <div className="flex items-center gap-2.5 rounded-xl border border-[#8B5CF6]/35 bg-[#21182F]/70 px-4 py-3">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#C4B5FD]" aria-hidden="true" />
                  <p className="text-sm font-medium text-[#F5F3FA]">
                    Reported Result:{' '}
                    <span className="text-[#C4B5FD]">{project.reportedResult}</span>
                  </p>
                </div>
              )}

              <div>
                <h4 className="font-mono-label text-[11px] uppercase tracking-wider text-[#C4B5FD]">
                  Key Features
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {project.features.map((f, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#B2AABD]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]"
                        aria-hidden="true"
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono-label text-[11px] uppercase tracking-wider text-[#C4B5FD]">
                  Technologies
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[rgba(196,181,253,0.16)] bg-[#08080D] px-2.5 py-1 font-mono-label text-xs text-[#F5F3FA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(196,181,253,0.14)] pt-5">
              {project.repositoryUrl ? (
                <a
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#8B5CF6] px-5 py-2.5 text-sm font-semibold text-[#F5F3FA] transition-colors hover:bg-[#C4B5FD]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  View Code
                </a>
              ) : (
                <span className="font-mono-label text-xs text-[#B2AABD]">
                  Repository link not supplied
                </span>
              )}

              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-[rgba(196,181,253,0.2)] bg-[#08080D] px-5 py-2 text-sm font-medium text-[#F5F3FA] transition-colors hover:border-[#8B5CF6]"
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
