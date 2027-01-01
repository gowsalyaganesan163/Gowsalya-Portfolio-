import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Github } from 'lucide-react';
import { PROJECTS } from '@/data/projectsData';
import { getCaseStudyForProject, getProjectBySlug } from '@/data/caseStudies';
import { AmbientBackground } from '@/components/AmbientBackground';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ProjectDiagram } from '@/components/ProjectDiagram';

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.id }));
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const study = getCaseStudyForProject(project);

  return (
    <div className="relative min-h-screen bg-[#08080D] text-[#F5F3FA]">
      <AmbientBackground />
      <SiteHeader />

      <main id="main-content" className="relative z-10 mx-auto max-w-[1280px] px-6 py-14 lg:px-12 lg:py-20">
        <Link
          href="/#projects"
          className="crimson-underline inline-flex items-center gap-2 font-mono-label text-xs uppercase tracking-wider text-[#C4B5FD]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Featured Projects
        </Link>

        <header className="mt-8 border-b border-[rgba(196,181,253,0.16)] pb-10">
          <p className="font-mono-label text-xs uppercase tracking-widest text-[#C4B5FD]">
            Case Study · {project.category}
          </p>
          <h1 className="mt-3 font-display text-4xl italic uppercase leading-tight text-[#F5F3FA] sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-[#B2AABD]">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            {project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#8B5CF6] px-5 py-2.5 text-sm font-semibold text-[#F5F3FA] transition-colors hover:bg-[#C4B5FD]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                View Code
              </a>
            )}
            <Link
              href="/projects"
              className="crimson-underline font-mono-label text-xs uppercase tracking-wider text-[#B2AABD] hover:text-[#F5F3FA]"
            >
              Browse Project Archive
            </Link>
          </div>
        </header>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <section aria-labelledby="cs-problem">
              <h2 id="cs-problem" className="font-display text-3xl italic uppercase text-[#F5F3FA]">
                Problem
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#B2AABD]">
                {study.problem}
              </p>
            </section>

            <section aria-labelledby="cs-role">
              <h2 id="cs-role" className="font-display text-3xl italic uppercase text-[#F5F3FA]">
                Role &amp; Context
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#B2AABD]">
                {study.role}
              </p>
            </section>

            <section aria-labelledby="cs-process">
              <h2 id="cs-process" className="font-display text-3xl italic uppercase text-[#F5F3FA]">
                Process &amp; Implementation
              </h2>
              <ul className="mt-4 space-y-3">
                {study.process.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-base text-[#B2AABD]"
                  >
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-[#8B5CF6]"
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="cs-outcome">
              <h2 id="cs-outcome" className="font-display text-3xl italic uppercase text-[#F5F3FA]">
                Outcome
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#F5F3FA]">
                {study.outcome}
              </p>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            {project.visualKind !== 'archive-default' && (
              <div className="overflow-hidden rounded-2xl border border-[rgba(196,181,253,0.18)] bg-[#111019]">
                <div className="aspect-[16/9] w-full">
                  <ProjectDiagram kind={project.visualKind} title={project.title} />
                </div>
                <p className="border-t border-[rgba(196,181,253,0.12)] px-4 py-2.5 font-mono-label text-[10px] uppercase tracking-wider text-[#B2AABD]">
                  Conceptual Diagram · System Illustration
                </p>
              </div>
            )}

            <div className="rounded-2xl border border-[rgba(196,181,253,0.16)] bg-[#111019]/90 p-6">
              <h3 className="font-display text-2xl italic uppercase text-[#F5F3FA]">
                Technical Stack
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="font-mono-label text-[10px] uppercase text-[#C4B5FD]">
                    Dataset
                  </dt>
                  <dd className="mt-0.5 text-[#F5F3FA]">{study.dataset}</dd>
                </div>
                <div>
                  <dt className="font-mono-label text-[10px] uppercase text-[#C4B5FD]">
                    Method
                  </dt>
                  <dd className="mt-0.5 text-[#F5F3FA]">{study.method}</dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[rgba(196,181,253,0.14)] bg-[#08080D] px-2.5 py-1 font-mono-label text-xs text-[#F5F3FA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
