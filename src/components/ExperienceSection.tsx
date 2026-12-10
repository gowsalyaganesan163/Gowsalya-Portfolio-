import { Briefcase } from 'lucide-react';
import { EXPERIENCE_ENTRIES } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20 bg-transparent py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#D17B56]">
              04 / Experience
            </p>
            <h2
              id="experience-heading"
              className="mt-3 font-display text-3xl text-[#F5F1EA] sm:text-4xl"
            >
              Practical Experience
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A9A49D]">
              Hands-on internship experience applying NLP, retrieval pipelines,
              and Python web engineering.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8">
              <ol className="relative border-l border-[#26262E] pl-6 sm:pl-8">
                {EXPERIENCE_ENTRIES.map((entry, idx) => (
                  <li key={idx} className="relative pb-2">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[31px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full border-2 border-[#D17B56] bg-[#0A0A0C] sm:-left-[39px]"
                    />

                    <div className="border border-[#26262E] bg-[#17171C] p-6 transition-colors duration-200 hover:border-[#D17B56]/55">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <Briefcase
                            className="h-4 w-4 shrink-0 text-[#D17B56]"
                            aria-hidden="true"
                          />
                          <h3 className="font-display text-xl text-[#F5F1EA]">
                            {entry.role}
                          </h3>
                        </div>

                        <span className="border border-[#D17B56]/35 bg-[#0A0A0C] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#E6A17E]">
                          Duration: {entry.duration}
                        </span>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[#A9A49D] sm:text-base">
                        {entry.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
