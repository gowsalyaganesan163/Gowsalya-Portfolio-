'use client';

import { useState } from 'react';
import { ArrowUpRight, Download, Eye, FileText, X } from 'lucide-react';
import {
  PROFILE,
  RESUME_AVAILABLE,
  RESUME_PDF_PATH,
} from '@/data/portfolioData';
import { MotionReveal, SectionHeading } from './MotionReveal';

export function ResumeSection() {
  const [previewRequested, setPreviewRequested] = useState(false);

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="relative py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
        <MotionReveal>
          <div className="glass-surface rounded-3xl p-6 sm:p-10 lg:p-12">
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-sm font-medium text-[#C4B5FD]">
                  06 / Resume
                </p>
                <SectionHeading
                  id="resume-heading"
                  lineOne="CURRICULUM"
                  lineTwo="VITAE."
                  inline
                  delay={0.06}
                  className="mt-3"
                />
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#B2AABD]">
                  {RESUME_AVAILABLE
                    ? 'View or download my ATS-formatted resume covering education, technical skills, applied AI/ML projects, and internship experience.'
                    : 'Place the real PDF at public/resume/Gowsalya-Ganesan-Resume.pdf to enable View and Download actions.'}
                </p>

                {RESUME_AVAILABLE && (
                  <div className="mt-7 flex flex-wrap gap-3.5">
                    <a
                      href={RESUME_PDF_PATH}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full bg-[#8B5CF6] px-6 py-3 text-sm font-semibold text-[#F5F3FA] shadow-[0_10px_28px_rgba(139,92,246,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C4B5FD] hover:text-[#08080D] active:scale-[0.98]"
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
                      className="inline-flex items-center gap-2 rounded-full border border-[rgba(196,181,253,0.22)] bg-[#08080D]/80 px-5 py-3 text-sm font-medium text-[#F5F3FA] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8B5CF6] hover:bg-[#21182F] active:scale-[0.98]"
                    >
                      <Download className="h-4 w-4 text-[#C4B5FD]" aria-hidden="true" />
                      Download Resume
                    </a>
                  </div>
                )}

                <dl className="mt-8 divide-y divide-[rgba(196,181,253,0.12)] border-t border-[rgba(196,181,253,0.12)] text-xs">
                  <div className="flex justify-between py-3">
                    <dt className="text-[#B2AABD]">File</dt>
                    <dd className="font-mono-label text-[#F5F3FA]">
                      Gowsalya-Ganesan-Resume.pdf
                    </dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-[#B2AABD]">Candidate</dt>
                    <dd className="font-medium text-[#F5F3FA]">{PROFILE.name}</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-[#B2AABD]">Degree</dt>
                    <dd className="font-medium text-[#F5F3FA]">
                      B.E. AI &amp; Data Science (2021–2025)
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-6">
                {RESUME_AVAILABLE ? (
                  <div className="overflow-hidden rounded-2xl border border-[rgba(196,181,253,0.18)] bg-[#08080D]">
                    <div className="flex items-center justify-between border-b border-[rgba(196,181,253,0.12)] px-4 py-3">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                        <span className="font-mono-label text-xs text-[#F5F3FA]">
                          Interactive Resume Preview
                        </span>
                      </div>
                      {previewRequested && (
                        <button
                          type="button"
                          onClick={() => setPreviewRequested(false)}
                          aria-label="Hide resume preview"
                          className="inline-flex items-center gap-1 font-mono-label text-[11px] uppercase text-[#B2AABD] hover:text-[#F5F3FA]"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                          Close
                        </button>
                      )}
                    </div>

                    {!previewRequested ? (
                      <div className="flex flex-col items-center justify-center p-10 text-center sm:p-12">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#8B5CF6]/40 bg-[#21182F] text-[#C4B5FD]">
                          <Eye className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <p className="mt-4 font-display text-2xl italic uppercase text-[#F5F3FA]">
                          Load PDF Preview on Demand
                        </p>
                        <p className="mt-2 max-w-sm text-sm text-[#B2AABD]">
                          Preview loads only when requested to keep page scrolling fast and lightweight.
                        </p>
                        <button
                          type="button"
                          onClick={() => setPreviewRequested(true)}
                          className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/60 bg-[#111019] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F5F3FA] transition-colors hover:bg-[#8B5CF6]"
                        >
                          Load Resume Preview
                        </button>
                      </div>
                    ) : (
                      <div>
                        <div className="hidden sm:block">
                          <iframe
                            src={`${RESUME_PDF_PATH}#view=FitH`}
                            title="Gowsalya Ganesan Resume PDF Preview"
                            className="h-[440px] w-full bg-white"
                          />
                        </div>
                        <div className="p-6 sm:hidden">
                          <p className="text-sm text-[#B2AABD]">
                            Mobile browsers render PDFs best in a dedicated tab.
                          </p>
                          <a
                            href={RESUME_PDF_PATH}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#8B5CF6] px-4 py-2.5 text-sm font-semibold text-[#F5F3FA]"
                          >
                            Open Resume PDF
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
