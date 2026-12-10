import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, FileText, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROFILE, RESUME_AVAILABLE, RESUME_PDF_PATH } from '../data/portfolioData';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const staggerItem = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-transparent scroll-mt-20"
    >
      {/* Understated warm copper light sweep behind content */}
      <div
        aria-hidden="true"
        className="hero-radial-wash pointer-events-none absolute -left-24 -top-24 h-[460px] w-[460px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(209,123,86,0.16) 0%, rgba(230,161,126,0.06) 45%, rgba(10,10,12,0) 75%)',
        }}
      />
      <div
        aria-hidden="true"
        className="hero-radial-wash pointer-events-none absolute -bottom-24 right-0 h-[400px] w-[400px] rounded-full blur-3xl"
        style={{
          animationDelay: '-9s',
          background:
            'radial-gradient(circle, rgba(209,123,86,0.1) 0%, rgba(169,164,157,0.05) 50%, rgba(10,10,12,0) 75%)',
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-start gap-12 px-4 py-16 sm:px-6 sm:py-22 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-28">
        {/* Left column: Staggered editorial typography */}
        <div className="lg:col-span-7">
          <motion.p
            {...staggerItem(0.04)}
            className="inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#D17B56]"
          >
            <span aria-hidden="true" className="h-px w-6 bg-[#D17B56]" />
            {PROFILE.eyebrow}
          </motion.p>

          <motion.p
            {...staggerItem(0.1)}
            className="mt-8 font-display text-xl italic text-[#A9A49D]"
          >
            {PROFILE.greeting}
          </motion.p>

          <motion.h1
            id="hero-heading"
            {...staggerItem(0.16)}
            className="mt-1.5 font-display text-5xl font-normal tracking-tight text-[#F5F1EA] sm:text-6xl lg:text-[4.5rem] lg:leading-[1.03]"
          >
            {PROFILE.name}
          </motion.h1>

          <motion.p
            {...staggerItem(0.22)}
            className="mt-4 max-w-xl text-lg font-medium text-[#E6A17E] sm:text-xl"
          >
            {PROFILE.headline}
          </motion.p>

          <motion.p
            {...staggerItem(0.28)}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#A9A49D] sm:text-[17px]"
          >
            {PROFILE.intro}
          </motion.p>

          <motion.div
            {...staggerItem(0.34)}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="group inline-flex items-center gap-2 bg-[#D17B56] px-5 py-3 text-sm font-semibold text-[#0A0A0C] transition-colors hover:bg-[#E6A17E] active:translate-y-px"
            >
              Explore My Work
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="group inline-flex items-center gap-2 border border-[#26262E] bg-[#17171C] px-5 py-3 text-sm font-medium text-[#F5F1EA] transition-colors hover:border-[#D17B56] hover:text-[#E6A17E] active:translate-y-px"
            >
              Let’s Connect
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link-underline inline-flex items-center gap-2 px-2 py-2 text-sm font-medium text-[#A9A49D] transition-colors hover:text-[#F5F1EA]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
          </motion.div>
        </div>

        {/* Right column: Revealing Portfolio Dossier */}
        <motion.aside
          aria-label="Portfolio overview"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="border border-[#26262E] bg-[#111114]/95 p-6 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)] transition-colors duration-300 hover:border-[#D17B56]/45 sm:p-8">
            <div className="flex items-baseline justify-between border-b border-[#26262E] pb-4">
              <span className="font-display text-xl text-[#F5F1EA]">
                Portfolio Dossier
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#76716B]">
                2021 — 2026
              </span>
            </div>

            <dl className="mt-5 divide-y divide-[#26262E] text-sm">
              <div className="flex justify-between gap-4 py-3.5">
                <dt className="text-[#A9A49D]">Education</dt>
                <dd className="text-right font-medium text-[#F5F1EA]">
                  B.E. AI &amp; Data Science
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3.5">
                <dt className="text-[#A9A49D]">Core Focus</dt>
                <dd className="text-right font-medium text-[#F5F1EA]">
                  ML · Deep Learning · NLP
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3.5">
                <dt className="text-[#A9A49D]">Experience</dt>
                <dd className="text-right font-medium text-[#F5F1EA]">
                  AI/ML Intern (Hybrid RAG)
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3.5">
                <dt className="text-[#A9A49D]">Open Source</dt>
                <dd className="text-right font-semibold text-[#D17B56]">
                  18 Public Repositories
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#26262E] pt-5">
              <Link
                to="/projects"
                className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E6A17E] transition-colors hover:text-[#F5F1EA]"
              >
                Browse Full Archive
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              {RESUME_AVAILABLE && (
                <a
                  href={RESUME_PDF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link-underline inline-flex items-center gap-1.5 text-xs font-medium text-[#A9A49D] hover:text-[#F5F1EA]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#D17B56]" aria-hidden="true" />
                  Resume PDF
                </a>
              )}
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
