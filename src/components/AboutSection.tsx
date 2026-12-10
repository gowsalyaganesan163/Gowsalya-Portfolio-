import { ABOUT_CONTENT } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 bg-gradient-to-b from-transparent via-[#111114]/75 to-transparent py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#D17B56]">
              01 / About
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-display text-4xl font-normal leading-tight text-[#F5F1EA] sm:text-5xl"
            >
              {ABOUT_CONTENT.heading}
            </h2>
            <div className="mt-6 h-[2px] w-14 bg-[#D17B56]" aria-hidden="true" />
          </Reveal>

          <Reveal delay={0.1} className="space-y-5 lg:col-span-7">
            {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-[#A9A49D] sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}

            <div className="mt-8 grid gap-6 border-t border-[#26262E] pt-6 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#76716B]">
                  Primary Domain
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#F5F1EA]">
                  Machine Learning &amp; Deep Learning
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#76716B]">
                  Active Exploration
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#F5F1EA]">
                  NLP, Hybrid RAG &amp; Generative AI
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#76716B]">
                  Target Roles
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#F5F1EA]">
                  Data Science &amp; ML Engineering
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
