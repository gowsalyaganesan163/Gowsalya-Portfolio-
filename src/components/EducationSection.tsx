import { GraduationCap } from 'lucide-react';
import { EDUCATION_ENTRIES } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-20 bg-gradient-to-b from-transparent via-[#111114]/65 to-transparent py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#D17B56]">
                05 / Education
              </p>
              <h2
                id="education-heading"
                className="mt-3 font-display text-3xl text-[#F5F1EA] sm:text-4xl"
              >
                Academic Foundation
              </h2>
            </div>

            <div className="lg:col-span-8">
              {EDUCATION_ENTRIES.map((edu, idx) => (
                <article
                  key={idx}
                  className="border border-[#26262E] bg-[#17171C] p-6 transition-colors duration-200 hover:border-[#D17B56]/55 sm:p-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-[#26262E] bg-[#0A0A0C] text-[#D17B56]">
                        <GraduationCap className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-2xl text-[#F5F1EA]">
                          {edu.degree}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#A9A49D] sm:text-base">
                          {edu.institution}
                        </p>
                      </div>
                    </div>

                    <span className="border border-[#26262E] bg-[#0A0A0C] px-3 py-1 font-mono text-xs text-[#F5F1EA]">
                      {edu.period}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
