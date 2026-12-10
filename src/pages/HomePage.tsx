import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Hero } from '../components/Hero';
import { AboutSection } from '../components/AboutSection';
import { SkillsSection } from '../components/SkillsSection';
import { FeaturedProjectsSection } from '../components/FeaturedProjectsSection';
import { ExperienceSection } from '../components/ExperienceSection';
import { EducationSection } from '../components/EducationSection';
import { CertificationsSection } from '../components/CertificationsSection';
import { ResumeSection } from '../components/ResumeSection';
import { ContactSection } from '../components/ContactSection';
import { SectionDivider } from '../components/Reveal';

export function HomePage() {
  const location = useLocation();
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isStaticMotion, setIsStaticMotion] = useState(false);

  useEffect(() => {
    const checkStatic = () => {
      const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
      const small = window.innerWidth < 768;
      setIsStaticMotion(coarse || small);
    };
    checkStatic();
    window.addEventListener('resize', checkStatic, { passive: true });
    return () => window.removeEventListener('resize', checkStatic);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const ambientY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion || isStaticMotion ? ['0%', '0%'] : ['0%', '45%'],
  );

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 50);
      }
    }
  }, [location.hash]);

  return (
    <main
      id="main-content"
      ref={containerRef}
      className="relative overflow-hidden bg-[#0A0A0C]"
    >
      {/* Continuous scroll-linked ambient light band across section boundaries */}
      <motion.div
        aria-hidden="true"
        style={{ y: ambientY }}
        className="pointer-events-none fixed inset-x-0 top-16 -z-0 mx-auto h-[520px] max-w-5xl rounded-full opacity-50 blur-3xl"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              'radial-gradient(ellipse at 50% 40%, rgba(209,123,86,0.08) 0%, rgba(28,28,36,0.14) 50%, rgba(10,10,12,0) 75%)',
          }}
        />
      </motion.div>

      <div className="relative z-10">
        <Hero />
        <SectionDivider />
        <AboutSection />
        <SectionDivider />
        <SkillsSection />
        <SectionDivider />
        <FeaturedProjectsSection />
        <SectionDivider />
        <ExperienceSection />
        <SectionDivider />
        <EducationSection />
        <SectionDivider />
        <CertificationsSection />
        <SectionDivider />
        <ResumeSection />
        <SectionDivider />
        <ContactSection />
      </div>
    </main>
  );
}
