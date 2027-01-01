'use client';

import {
  KeyboardEvent,
  TouchEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { PortfolioProject } from '@/types/portfolio';
import { ProjectDiagram } from './ProjectDiagram';

interface OrbitProjectShowcaseProps {
  projects: PortfolioProject[];
  onSelect: (project: PortfolioProject) => void;
}

const FULL_ORBIT_SECONDS = 36;

export function OrbitProjectShowcase({
  projects,
  onSelect,
}: OrbitProjectShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();
  const count = projects.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isKeyboardFocused, setIsKeyboardFocused] = useState(false);
  const [isOnScreen, setIsOnScreen] = useState(true);

  const sectionWrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const baseAngleRef = useRef(0);
  const targetSnapRef = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setActiveIndex(0);
    baseAngleRef.current = count === 2 ? 0.45 : 0;
    targetSnapRef.current = null;
  }, [count]);

  useEffect(() => {
    const el = sectionWrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsOnScreen(entry.isIntersecting),
      { threshold: 0.05 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const bringToFront = useCallback(
    (index: number) => {
      if (count <= 1) return;
      const step = (2 * Math.PI) / count;
      const desiredMod = -index * step;
      const twoPi = 2 * Math.PI;
      let diff = ((desiredMod - baseAngleRef.current) % twoPi + twoPi) % twoPi;
      if (diff > Math.PI) diff -= twoPi;
      targetSnapRef.current = baseAngleRef.current + diff;
      setActiveIndex(index);
    },
    [count],
  );

  const handlePrev = useCallback(() => {
    if (count <= 1) return;
    bringToFront((activeIndex - 1 + count) % count);
  }, [activeIndex, bringToFront, count]);

  const handleNext = useCallback(() => {
    if (count <= 1) return;
    bringToFront((activeIndex + 1) % count);
  }, [activeIndex, bringToFront, count]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  // Continuous 60fps elliptical 3D orbit (never stops on mouse hover)
  useEffect(() => {
    if (prefersReducedMotion || count <= 1 || !isOnScreen) return;

    let rafId = 0;
    let lastTime = performance.now();
    const stepAngle = (2 * Math.PI) / count;
    const omega = (2 * Math.PI) / FULL_ORBIT_SECONDS;

    const renderCards = (angleOffset: number) => {
      const stageWidth = stageRef.current?.clientWidth ?? 1160;
      const isTablet = stageWidth < 1024;

      // Desktop/Tablet elliptical radii calculated from container width
      const radiusX =
        count === 2
          ? Math.min(240, Math.max(165, stageWidth * 0.22))
          : count <= 4
            ? Math.min(380, Math.max(230, stageWidth * 0.33))
            : Math.min(455, Math.max(260, stageWidth * (isTablet ? 0.35 : 0.39)));

      const radiusY = count === 2 ? 36 : 76;

      let frontIdx = 0;
      let bestZ = -Infinity;

      // 1. Desktop & Tablet 3D cards
      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const theta = angleOffset + i * stepAngle;
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta); // +1 = front, -1 = back
        const depth = (cosT + 1) / 2; // 0..1

        const x =
          sinT * radiusX + (count === 2 ? cosT * -32 + 32 : 0);
        const y = cosT * radiusY;

        // Scale: front = 1.0, sides ~0.84, back ~0.68
        const scale =
          count === 2 ? 0.82 + depth * 0.18 : 0.67 + depth * 0.33;
        const opacity =
          count === 2
            ? 0.72 + depth * 0.28
            : depth < 0.35
              ? 0.26 + depth * 0.5
              : 0.48 + depth * 0.52;
        const rotY = -sinT * (count === 2 ? 8 : 10);
        const zIndex = Math.round(depth * 100);

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
          1,
        )}px, 0) perspective(1400px) rotateY(${rotY.toFixed(
          1,
        )}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);

        if (cosT > bestZ) {
          bestZ = cosT;
          frontIdx = i;
        }
      }

      // 2. Mobile single-card focused orbit with subtle neighboring card previews
      for (let i = 0; i < count; i++) {
        const mel = mobileCardRefs.current[i];
        if (!mel) continue;

        const theta = angleOffset + i * stepAngle;
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);
        const depth = (cosT + 1) / 2;

        const x = sinT * 270;
        const y = cosT * 12;
        const scale = 0.78 + depth * 0.22;
        const opacity = depth < 0.25 ? 0 : 0.35 + depth * 0.65;
        const zIndex = Math.round(depth * 100);

        mel.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
          1,
        )}px, 0) scale(${scale.toFixed(3)})`;
        mel.style.opacity = opacity.toFixed(3);
        mel.style.zIndex = String(zIndex);
        mel.style.pointerEvents = depth > 0.75 ? 'auto' : 'none';
      }

      setActiveIndex((prev) => (prev === frontIdx ? prev : frontIdx));
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (targetSnapRef.current !== null) {
        const delta = targetSnapRef.current - baseAngleRef.current;
        if (Math.abs(delta) < 0.004) {
          baseAngleRef.current = targetSnapRef.current;
          targetSnapRef.current = null;
        } else {
          baseAngleRef.current += delta * Math.min(1, dt * 8);
        }
      } else if (!isKeyboardFocused) {
        baseAngleRef.current += omega * dt;
      }

      renderCards(baseAngleRef.current);
      rafId = requestAnimationFrame(tick);
    };

    renderCards(baseAngleRef.current);
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [count, isKeyboardFocused, isOnScreen, prefersReducedMotion]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = endX - touchStartX.current;
    if (Math.abs(diff) > 38) {
      if (diff < 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  if (count === 0) return null;

  const renderCardBody = (project: PortfolioProject, index: number) => (
    <>
      <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden border-b border-[rgba(196,181,253,0.16)] bg-[#08080D]">
        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
          <ProjectDiagram kind={project.visualKind} title={project.title} />
        </div>
        <span className="absolute left-4 top-3 rounded-full border border-[rgba(196,181,253,0.24)] bg-[#08080D]/90 px-3 py-1 text-[11px] font-medium text-[#C4B5FD]">
          {String(index + 1).padStart(2, '0')} · {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="line-clamp-2 text-[17px] font-bold leading-snug text-[#F5F3FA]">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#B2AABD] sm:text-[13px]">
          {project.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[rgba(196,181,253,0.18)] bg-[#08080D]/90 px-2.5 py-0.5 text-[11px] font-medium text-[#F5F3FA]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[rgba(196,181,253,0.14)] pt-3.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(project);
            }}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#8B5CF6] px-4 py-2 text-xs font-semibold text-[#F5F3FA] transition-colors hover:bg-[#C4B5FD] hover:text-[#08080D]"
          >
            Project Details
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="crimson-underline inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-[#C4B5FD] hover:text-[#F5F3FA]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              View Code
            </a>
          )}
        </div>
      </div>
    </>
  );

  return (
    <div ref={sectionWrapRef} onKeyDown={handleKeyDown} className="relative mt-6">
      {/* DESKTOP & TABLET 3D ELLIPTICAL ORBIT */}
      {!prefersReducedMotion && count > 1 && (
        <div
          ref={stageRef}
          onFocusCapture={(e) => {
            if (e.target.matches(':focus-visible')) setIsKeyboardFocused(true);
          }}
          onBlurCapture={() => setIsKeyboardFocused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          aria-roledescription="carousel"
          aria-label="Projects 3D elliptical orbit"
          className="relative hidden h-[630px] w-full items-center justify-center overflow-hidden md:flex lg:h-[650px]"
        >
          {/* Three thin glowing violet elliptical orbit paths behind cards */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1160 500"
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="orbitPathGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.12" />
                <stop offset="50%" stopColor="#C4B5FD" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.12" />
              </linearGradient>
            </defs>
            <ellipse
              cx="580"
              cy="255"
              rx={count === 2 ? 310 : 475}
              ry={count === 2 ? 92 : 128}
              fill="none"
              stroke="url(#orbitPathGrad)"
              strokeWidth="1.4"
            />
            <ellipse
              cx="580"
              cy="255"
              rx={count === 2 ? 260 : 410}
              ry={count === 2 ? 70 : 98}
              fill="none"
              stroke="#8B5CF6"
              strokeOpacity="0.22"
              strokeWidth="1"
              strokeDasharray="6 8"
            />
            <ellipse
              cx="580"
              cy="265"
              rx={count === 2 ? 350 : 520}
              ry={count === 2 ? 114 : 154}
              fill="none"
              stroke="#21182F"
              strokeOpacity="0.75"
              strokeWidth="1.2"
            />
            <circle r="4.5" fill="#C4B5FD" opacity="0.95">
              <animateMotion
                dur="18s"
                repeatCount="indefinite"
                path={
                  count === 2
                    ? 'M 270 255 A 310 92 0 1 1 890 255 A 310 92 0 1 1 270 255'
                    : 'M 105 255 A 475 128 0 1 1 1055 255 A 475 128 0 1 1 105 255'
                }
              />
            </circle>
          </svg>

          {/* Soft purple light behind center card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-32 bottom-10 h-44 rounded-full opacity-80"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(139,92,246,0.26) 0%, rgba(33,24,47,0.42) 52%, transparent 76%)',
            }}
          />

          {/* 3D Orbiting Glass Cards */}
          {projects.map((project, index) => {
            const isFront = index === activeIndex;
            return (
              <div
                key={project.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                onClick={() => {
                  if (!isFront) bringToFront(index);
                }}
                style={{
                  willChange: 'transform, opacity',
                  background:
                    'linear-gradient(155deg, rgba(26, 20, 42, 0.94) 0%, rgba(13, 12, 20, 0.96) 100%)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                }}
                className={`luxury-sweep group absolute flex h-[460px] w-[335px] cursor-pointer flex-col overflow-hidden rounded-[22px] border transition-[border-color,box-shadow] duration-300 hover:border-[#8B5CF6]/90 lg:w-[356px] ${
                  isFront
                    ? 'border-[#8B5CF6]/85 shadow-[0_28px_72px_-16px_rgba(139,92,246,0.48),inset_0_1px_0_rgba(196,181,253,0.24)]'
                    : 'border-[rgba(196,181,253,0.2)] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(196,181,253,0.12)]'
                }`}
              >
                {renderCardBody(project, index)}
              </div>
            );
          })}
        </div>
      )}

      {/* MOBILE ANIMATED CAROUSEL (with neighboring preview) */}
      {!prefersReducedMotion && count > 1 && (
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          aria-roledescription="carousel"
          aria-label="Mobile projects carousel"
          className="relative flex h-[490px] w-full items-center justify-center overflow-hidden md:hidden"
        >
          {projects.map((project, index) => {
            const isFront = index === activeIndex;
            return (
              <div
                key={`mob-${project.id}`}
                ref={(el) => {
                  mobileCardRefs.current[index] = el;
                }}
                style={{
                  willChange: 'transform, opacity',
                  background:
                    'linear-gradient(155deg, rgba(26, 20, 42, 0.95) 0%, rgba(13, 12, 20, 0.97) 100%)',
                }}
                className={`group absolute flex h-[458px] w-[310px] flex-col overflow-hidden rounded-[22px] border sm:w-[340px] ${
                  isFront
                    ? 'border-[#8B5CF6]/85 shadow-[0_22px_54px_-16px_rgba(139,92,246,0.42)]'
                    : 'border-[rgba(196,181,253,0.18)]'
                }`}
              >
                {renderCardBody(project, index)}
              </div>
            );
          })}
        </div>
      )}

      {/* REDUCED MOTION OR SINGLE-PROJECT STATIC BROWSABLE LAYOUT */}
      {(prefersReducedMotion || count === 1) && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <article
              key={project.id}
              style={{
                background:
                  'linear-gradient(155deg, rgba(26, 20, 42, 0.94) 0%, rgba(13, 12, 20, 0.96) 100%)',
              }}
              className="group flex h-[458px] flex-col overflow-hidden rounded-[22px] border border-[rgba(196,181,253,0.22)] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.88)]"
            >
              {renderCardBody(project, idx)}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
