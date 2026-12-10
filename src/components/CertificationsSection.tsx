import { Award, BadgeCheck, Compass } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { CertificationEntry } from '../types/portfolio';
import { Reveal } from './Reveal';

function getTypeLabel(type: CertificationEntry['type']) {
  switch (type) {
    case 'achievement':
      return 'Achievement';
    case 'simulation':
      return 'Job Simulation';
    case 'certification':
      return 'Certification';
  }
}

function getTypeIcon(type: CertificationEntry['type']) {
  switch (type) {
    case 'achievement':
      return Award;
    case 'simulation':
      return Compass;
    case 'certification':
      return BadgeCheck;
  }
}

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="scroll-mt-20 bg-transparent py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#D17B56]">
              06 / Certifications &amp; Achievement
            </p>
            <h2
              id="certifications-heading"
              className="mt-3 font-display text-3xl text-[#F5F1EA] sm:text-4xl"
            >
              Simulations, Credentials &amp; Recognition
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#26262E] border-y border-[#26262E] bg-[#111114]">
            {CERTIFICATIONS.map((item, idx) => {
              const Icon = getTypeIcon(item.type);
              const isAchievement = item.type === 'achievement';

              return (
                <div
                  key={idx}
                  className="flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-[#17171C]/75 sm:flex-row sm:items-center sm:p-6"
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border ${
                        isAchievement
                          ? 'border-[#D17B56]/45 bg-[#0A0A0C] text-[#D17B56]'
                          : 'border-[#26262E] bg-[#0A0A0C] text-[#E6A17E]'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>

                    <div>
                      <h3 className="font-display text-lg text-[#F5F1EA] sm:text-xl">
                        {item.title}
                      </h3>
                      {(item.issuer || item.date) && (
                        <p className="mt-1 text-sm text-[#A9A49D]">
                          {[item.issuer, item.date].filter(Boolean).join(' · ')}
                        </p>
                      )}
                    </div>
                  </div>

                  <span
                    className={`self-start px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider sm:self-center ${
                      isAchievement
                        ? 'border border-[#D17B56]/40 bg-[#D17B56]/12 text-[#E6A17E]'
                        : 'border border-[#26262E] bg-[#17171C] text-[#A9A49D]'
                    }`}
                  >
                    {getTypeLabel(item.type)}
                  </span>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
