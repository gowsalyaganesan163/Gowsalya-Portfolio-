import { AmbientBackground } from '@/components/AmbientBackground';
import { ScrollProgressBar } from '@/components/ScrollProgressBar';
import { OpeningCurtain } from '@/components/OpeningCurtain';
import { SiteHeader } from '@/components/SiteHeader';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { SelectedWorkSection } from '@/components/SelectedWorkSection';
import { SkillsSection } from '@/components/SkillsSection';
import { ExperienceEducationSection } from '@/components/ExperienceEducationSection';
import { CertificationsSection } from '@/components/CertificationsSection';
import { ResumeSection } from '@/components/ResumeSection';
import { ContactSection } from '@/components/ContactSection';
import { SiteFooter } from '@/components/SiteFooter';
import { GoldDivider } from '@/components/MotionReveal';

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#08080D] text-[#F5F3FA]">
      <OpeningCurtain />
      <ScrollProgressBar />
      <AmbientBackground />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#8B5CF6] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#F5F3FA]"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content" className="relative z-10">
        <HeroSection />
        <GoldDivider />
        <AboutSection />
        <GoldDivider />
        <SelectedWorkSection />
        <GoldDivider />
        <SkillsSection />
        <GoldDivider />
        <ExperienceEducationSection />
        <GoldDivider />
        <CertificationsSection />
        <GoldDivider />
        <ResumeSection />
        <GoldDivider />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
