import { Link } from 'react-router-dom';
import { FileText, Github, Mail } from 'lucide-react';
import { PROFILE, RESUME_AVAILABLE, RESUME_PDF_PATH } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-[#26262E] bg-[#111114] py-10">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center border border-[#26262E] bg-[#17171C] font-display text-xs text-[#F5F1EA]">
              {PROFILE.mark}
            </span>
            <span className="font-display text-sm text-[#F5F1EA]">
              {PROFILE.labName}
            </span>
          </div>
          <p className="mt-2 text-xs text-[#A9A49D]">
            {PROFILE.name} · AI &amp; Data Science Portfolio
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-[#A9A49D]">
          <Link to="/projects" className="editorial-link-underline transition-colors hover:text-[#F5F1EA]">
            Project Archive
          </Link>
          {RESUME_AVAILABLE && (
            <a
              href={RESUME_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link-underline inline-flex items-center gap-1.5 transition-colors hover:text-[#F5F1EA]"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Resume
            </a>
          )}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link-underline inline-flex items-center gap-1.5 transition-colors hover:text-[#F5F1EA]"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            GitHub
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="editorial-link-underline inline-flex items-center gap-1.5 transition-colors hover:text-[#F5F1EA]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
