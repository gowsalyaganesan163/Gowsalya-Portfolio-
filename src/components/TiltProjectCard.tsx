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
import { ArrowUpRight, Github } from 'lucide-react';
import { PortfolioProject } from '@/types/portfolio';
import { ProjectDiagram } from './ProjectDiagram';

interface TiltProjectCardProps {
  project: PortfolioProject;
  index: number;
  staggerOffsetClass: string;
  onSelect: (project: PortfolioProject) => void;
}

export function TiltProjectCard({
  project,
  index,
  staggerOffsetClass,
  onSelect,
}: TiltProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      setFinePointer(window.matchMedia('(pointer: fine)').matches);
    }
  }, []);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  const smoothX = useSpring(mx, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(my, { stiffness: 220, damping: 24 });

  // Tilt up to +/-5 degrees
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  // Artwork slight shift within the card
  const artX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const artY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const highlightBg = useMotionTemplate`radial-gradient(420px circle at ${spotX}% ${spotY}%, rgba(139, 92, 246, 0.14), transparent 60%)`;

  const handlePointerMove = (e: MouseEvent<HTMLElement>) => {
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
    <motion.article
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      whileHover={prefersReducedMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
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
      className={`glass-surface group relative flex flex-col overflow-hidden rounded-2xl transition-colors duration-300 focus-within:border-[#8B5CF6]/80 hover:border-[#8B5CF6]/80 hover:shadow-[0_26px_60px_-20px_rgba(139,92,246,0.28)] ${staggerOffsetClass}`}
    >
      {/* Shifting specular highlight across the glass surface */}
      {finePointer && !prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: highlightBg }}
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}

      {/* Artwork frame with inner shift */}
      <div className="relative aspect-[16/9] overflow-hidden border-b border-[rgba(196,181,253,0.12)] bg-[#08080D]">
        <motion.div
          style={
            finePointer && !prefersReducedMotion ? { x: artX, y: artY } : undefined
          }
          className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.05]"
        >
          <ProjectDiagram kind={project.visualKind} title={project.title} />
        </motion.div>
        <span className="absolute left-4 top-4 z-20 rounded-full border border-[rgba(196,181,253,0.18)] bg-[#08080D]/85 px-3 py-1 font-mono-label text-[10px] uppercase tracking-wider text-[#C4B5FD] backdrop-blur-sm">
          0{index + 1} · {project.category}
        </span>
      </div>

      <div className="relative z-20 flex flex-1 flex-col p-6 sm:p-8">
        <h3 className="font-display text-2xl italic uppercase leading-tight text-[#F5F3FA] transition-colors group-hover:text-[#C4B5FD] sm:text-3xl">
          {project.title}
        </h3>

        {project.reportedResult && (
          <p className="mt-2.5 inline-flex self-start rounded-full border border-[#8B5CF6]/40 bg-[#21182F] px-3 py-0.5 font-mono-label text-[11px] text-[#F5F3FA]">
            {project.reportedResult}
          </p>
        )}

        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#B2AABD] sm:text-[15px]">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[rgba(196,181,253,0.14)] bg-[#08080D]/90 px-2.5 py-0.5 font-mono-label text-[11px] text-[#F5F3FA]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(196,181,253,0.12)] pt-5">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#8B5CF6] px-4 py-2 text-xs font-semibold text-[#F5F3FA] transition-all duration-200 hover:bg-[#C4B5FD] active:scale-[0.98]"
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
              className="crimson-underline inline-flex items-center gap-1.5 font-mono-label text-xs uppercase tracking-wider text-[#B2AABD] transition-colors hover:text-[#F5F3FA]"
            >
              <Github className="h-3.5 w-3.5 text-[#C4B5FD]" aria-hidden="true" />
              View Code
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
