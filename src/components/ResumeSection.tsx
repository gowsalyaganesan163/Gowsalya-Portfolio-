import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Download, FileText, Maximize2, X } from 'lucide-react';
import {
  PROFILE,
  RESUME_AVAILABLE,
  RESUME_PDF_PATH,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ResumeSection() {
  const [expanded, setExpanded] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!expanded) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [expanded]);

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="scroll-mt-20 bg-gradient-to-b from-transparent via-[#17171C]/70 to-transparent py-20 text-[#F5F1EA] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#D17B56]">
                07 / Resume
              </p>
              <h2
                id="resume-heading"
                className="mt-3 font-display text-3xl text-[#F5F1EA] sm:text-4xl"
              >
                Curriculum Vitae
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A9A49D] sm:text-base">
                {RESUME_AVAILABLE
                  ? 'View or download Gowsalya Ganesan’s ATS-formatted resume summarizing education, technical skills, projects, internship experience, and certifications.'
                  : 'The resume PDF has not yet been uploaded. Once supplied, direct View and Download actions will appear here.'}
              </p>

              {RESUME_AVAILABLE && (
                <div className="mt-7 flex flex-wrap gap-3.5">
                  <a
                    href={RESUME_PDF_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 bg-[#D17B56] px-5 py-2.5 text-sm font-semibold text-[#0A0A0C] transition-colors hover:bg-[#E6A17E] active:translate-y-px"
                  >
                    View Resume
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href={RESUME_PDF_PATH}
                    download="Gowsalya-Ganesan-Resume.pdf"
                    className="inline-flex items-center gap-2 border border-[#26262E] bg-[#111114] px-5 py-2.5 text-sm font-medium text-[#F5F1EA] transition-colors hover:border-[#D17B56] hover:text-[#E6A17E] active:translate-y-px"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download Resume
                  </a>
                </div>
              )}

              <dl className="mt-8 divide-y divide-[#26262E] border-t border-[#26262E] text-xs">
                <div className="flex justify-between py-3">
                  <dt className="text-[#76716B]">Document</dt>
                  <dd className="font-mono text-[#F5F1EA]">
                    Gowsalya-Ganesan-Resume.pdf
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-[#76716B]">Candidate</dt>
                  <dd className="font-medium text-[#F5F1EA]">{PROFILE.name}</dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-[#76716B]">Degree</dt>
                  <dd className="font-medium text-[#F5F1EA]">
                    B.E. AI &amp; Data Science (2021–2025)
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6">
              {RESUME_AVAILABLE ? (
                <div className="border border-[#26262E] bg-[#111114] shadow-2xl">
                  <div className="flex items-center justify-between border-b border-[#26262E] bg-[#0A0A0C] px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <FileText
                        className="h-4 w-4 text-[#D17B56]"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs text-[#F5F1EA]">
                        Resume Preview
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setExpanded(true)}
                        className="hidden items-center gap-1 font-mono text-[11px] text-[#A9A49D] transition-colors hover:text-[#E6A17E] sm:inline-flex"
                      >
                        <Maximize2 className="h-3 w-3" aria-hidden="true" />
                        Expand
                      </button>
                      <a
                        href={RESUME_PDF_PATH}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link-underline font-mono text-[11px] text-[#E6A17E]"
                      >
                        Open tab
                      </a>
                    </div>
                  </div>

                  {/* Desktop inline PDF preview */}
                  <div className="hidden sm:block">
                    <iframe
                      src={`${RESUME_PDF_PATH}#view=FitH`}
                      title="Gowsalya Ganesan Resume PDF Preview"
                      className="h-[420px] w-full bg-white"
                    />
                  </div>

                  {/* Mobile-friendly action card */}
                  <div className="p-5 sm:hidden">
                    <p className="text-sm text-[#A9A49D]">
                      Tap below to open or download the full PDF on your mobile
                      device.
                    </p>
                    <div className="mt-4 flex flex-col gap-2.5">
                      <a
                        href={RESUME_PDF_PATH}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 bg-[#D17B56] px-4 py-2.5 text-sm font-semibold text-[#0A0A0C]"
                      >
                        Open Resume PDF
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <a
                        href={RESUME_PDF_PATH}
                        download="Gowsalya-Ganesan-Resume.pdf"
                        className="inline-flex items-center justify-center gap-2 border border-[#26262E] bg-[#17171C] px-4 py-2.5 text-sm font-medium text-[#F5F1EA]"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        Download PDF
                      </a>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Expanded Resume Preview Modal */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label="Expanded resume preview"
            onClick={() => setExpanded(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-[88vh] w-full max-w-4xl flex-col border border-[#26262E] bg-[#111114] text-[#F5F1EA] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#26262E] bg-[#0A0A0C] px-5 py-3">
                <span className="font-display text-lg">
                  {PROFILE.name} — Resume
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={RESUME_PDF_PATH}
                    download="Gowsalya-Ganesan-Resume.pdf"
                    className="inline-flex items-center gap-1.5 bg-[#D17B56] px-3 py-1.5 text-xs font-semibold text-[#0A0A0C] hover:bg-[#E6A17E]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download
                  </a>
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={() => setExpanded(false)}
                    aria-label="Close expanded resume preview"
                    className="border border-[#26262E] bg-[#17171C] p-1.5 text-[#A9A49D] hover:border-[#D17B56] hover:text-[#F5F1EA]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
              <iframe
                src={`${RESUME_PDF_PATH}#view=FitH`}
                title="Gowsalya Ganesan Expanded Resume PDF"
                className="w-full flex-1 bg-white"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
