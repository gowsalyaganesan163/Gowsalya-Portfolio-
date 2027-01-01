'use client';

import { FormEvent, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import {
  CONTACT_COPY,
  PROFILE,
  RESUME_AVAILABLE,
  RESUME_PDF_PATH,
} from '@/data/portfolioData';
import { InteractiveGlassCard } from './InteractiveGlassCard';
import { MotionReveal, SectionHeading } from './MotionReveal';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const CONTACT_PARTICLES = [
  { color: '#8B5CF6', r: 5, path: 'M 40 280 C 120 80, 260 60, 210 190 C 170 290, 320 310, 370 120', dur: '14s' },
  { color: '#C4B5FD', r: 4, path: 'M 360 280 C 290 100, 140 80, 200 190 C 240 270, 90 290, 50 110', dur: '16s' },
  { color: '#F5F3FA', r: 3.5, path: 'M 200 320 C 80 220, 110 70, 205 185 C 290 290, 330 140, 200 40', dur: '18s' },
  { color: '#8B5CF6', r: 4.5, path: 'M 60 120 C 170 40, 280 120, 205 190 C 130 250, 270 330, 350 230', dur: '15s' },
  { color: '#C4B5FD', r: 3.5, path: 'M 330 80 C 240 20, 120 140, 200 195 C 270 245, 160 340, 70 260', dur: '17s' },
];

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);
  const [mailtoOpened, setMailtoOpened] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!subject.trim()) next.subject = 'Please enter a subject.';
    if (!message.trim()) {
      next.message = 'Please enter a message.';
    } else if (message.trim().length < 10) {
      next.message = 'Please write at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setMailtoOpened(false);
      return;
    }

    const bodyText = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
    const href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject.trim(),
    )}&body=${encodeURIComponent(bodyText)}`;

    setMailtoOpened(true);
    window.location.href = href;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="ambient-burgundy-two pointer-events-none absolute -bottom-24 right-0 h-[460px] w-[460px] rounded-full opacity-75"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.16) 0%, rgba(33,24,47,0.52) 48%, transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* LEFT SIDE: Heading, Intro, Glass Email Card, Links, & Contact Form */}
          <div className="lg:col-span-7">
            <MotionReveal>
              <p className="text-sm font-medium text-[#C4B5FD]">
                07 / Contact
              </p>
            </MotionReveal>

            <SectionHeading
              id="contact-heading"
              lineOne="LET'S"
              lineTwo="CONNECT."
              inline
              delay={0.06}
              className="mt-3"
            />

            <MotionReveal delay={0.12}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B2AABD]">
                {CONTACT_COPY.description}
              </p>
            </MotionReveal>

            {/* Glass Email Card + Quick Links */}
            <InteractiveGlassCard delay={0.16} className="mt-7 p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#C4B5FD]">Direct Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="crimson-underline mt-1 inline-flex items-center gap-2 text-base font-semibold text-[#F5F3FA]"
                  >
                    <Mail className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(196,181,253,0.18)] bg-[#08080D]/80 px-3.5 py-1.5 text-xs font-medium text-[#F5F3FA] transition-colors hover:border-[#8B5CF6]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy Email
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-5 border-t border-[rgba(196,181,253,0.12)] pt-4 text-sm text-[#F5F3FA]">
                <a
                  href={`tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`}
                  className="inline-flex items-center gap-2 text-[#B2AABD] transition-colors hover:text-[#F5F3FA]"
                >
                  <Phone className="h-4 w-4 text-[#C4B5FD]" aria-hidden="true" />
                  {PROFILE.phone}
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="crimson-underline inline-flex items-center gap-1.5 text-[#B2AABD] transition-colors hover:text-[#F5F3FA]"
                >
                  <Github className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  github.com/{PROFILE.githubHandle}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                {RESUME_AVAILABLE && (
                  <a
                    href={RESUME_PDF_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/45 bg-[#21182F] px-3.5 py-1.5 text-xs font-medium text-[#F5F3FA] transition-colors hover:bg-[#8B5CF6]"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    Resume PDF
                  </a>
                )}
              </div>
            </InteractiveGlassCard>

            {/* Glass Contact Form */}
            <MotionReveal delay={0.22}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="glass-surface luxury-sweep mt-6 rounded-3xl p-6 sm:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#B2AABD]"
                    >
                      Name <span className="text-[#8B5CF6]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      placeholder="Your name"
                      className="mt-2 w-full rounded-xl border border-[rgba(196,181,253,0.14)] bg-[#08080D]/85 px-4 py-3 text-sm text-[#F5F3FA] placeholder-[#B2AABD]/50 transition-colors focus:border-[#8B5CF6]"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#C4B5FD]">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#B2AABD]"
                    >
                      Email <span className="text-[#8B5CF6]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-xl border border-[rgba(196,181,253,0.14)] bg-[#08080D]/85 px-4 py-3 text-sm text-[#F5F3FA] placeholder-[#B2AABD]/50 transition-colors focus:border-[#8B5CF6]"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#C4B5FD]">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[#B2AABD]"
                  >
                    Subject <span className="text-[#8B5CF6]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      if (errors.subject) setErrors((p) => ({ ...p, subject: undefined }));
                    }}
                    aria-invalid={Boolean(errors.subject)}
                    placeholder="Data Science / ML Opportunity"
                    className="mt-2 w-full rounded-xl border border-[rgba(196,181,253,0.14)] bg-[#08080D]/85 px-4 py-3 text-sm text-[#F5F3FA] placeholder-[#B2AABD]/50 transition-colors focus:border-[#8B5CF6]"
                  />
                  {errors.subject && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#C4B5FD]">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#B2AABD]"
                  >
                    Message <span className="text-[#8B5CF6]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                    }}
                    aria-invalid={Boolean(errors.message)}
                    placeholder="Share details about the opportunity or project..."
                    className="mt-2 w-full rounded-xl border border-[rgba(196,181,253,0.14)] bg-[#08080D]/85 px-4 py-3 text-sm text-[#F5F3FA] placeholder-[#B2AABD]/50 transition-colors focus:border-[#8B5CF6]"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#C4B5FD]">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#8B5CF6] px-6 py-3 text-sm font-semibold text-[#F5F3FA] shadow-[0_10px_28px_rgba(139,92,246,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C4B5FD] hover:text-[#08080D] active:scale-[0.98]"
                  >
                    <Send className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    Compose Email
                  </button>

                  <p className="text-xs text-[#B2AABD]">
                    Opens your mail client prefilled to{' '}
                    <span className="font-medium text-[#F5F3FA]">{PROFILE.email}</span>.
                  </p>
                </div>

                {mailtoOpened && (
                  <div
                    role="status"
                    className="mt-4 rounded-xl border border-[#8B5CF6]/40 bg-[#21182F] p-3.5 text-xs text-[#F5F3FA]"
                  >
                    Your email application was opened with a prefilled draft to{' '}
                    <span className="font-semibold text-[#C4B5FD]">{PROFILE.email}</span>.
                  </div>
                )}
              </form>
            </MotionReveal>
          </div>

          {/* RIGHT SIDE: Original Animated Light-Marker Visualization */}
          <div className="hidden lg:col-span-5 lg:flex lg:items-center lg:justify-center">
            <InteractiveGlassCard delay={0.2} className="w-full p-6">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#08080D]/80">
                <svg
                  viewBox="0 0 400 360"
                  role="img"
                  aria-label="Animated red, coral, and warm-white light markers forming and dispersing along curved paths"
                  className="h-full w-full"
                >
                  <defs>
                    <radialGradient id="contactCoreGlow" cx="50%" cy="52%" r="48%">
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.32" />
                      <stop offset="55%" stopColor="#21182F" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#08080D" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="200" cy="185" r="145" fill="url(#contactCoreGlow)" />

                  {/* Curved orbital paths */}
                  {CONTACT_PARTICLES.map((p, idx) => (
                    <path
                      key={`path-${idx}`}
                      d={p.path}
                      fill="none"
                      stroke={p.color}
                      strokeOpacity="0.22"
                      strokeWidth="1.2"
                    />
                  ))}

                  {/* Central geometric cluster that softly breathes */}
                  <motion.g
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { scale: [0.94, 1.06, 0.94], opacity: [0.6, 0.95, 0.6] }
                    }
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transformOrigin: '200px 185px' }}
                  >
                    <circle
                      cx="200"
                      cy="185"
                      r="46"
                      fill="none"
                      stroke="#8B5CF6"
                      strokeOpacity="0.55"
                      strokeDasharray="4 5"
                    />
                    <circle
                      cx="200"
                      cy="185"
                      r="18"
                      fill="#21182F"
                      stroke="#C4B5FD"
                      strokeWidth="1.4"
                    />
                  </motion.g>

                  {/* Light markers gathering & dispersing along curves */}
                  {!prefersReducedMotion &&
                    CONTACT_PARTICLES.map((p, idx) => (
                      <circle key={`orb-${idx}`} r={p.r} fill={p.color}>
                        <animateMotion dur={p.dur} repeatCount="indefinite" path={p.path} />
                      </circle>
                    ))}
                </svg>
              </div>
            </InteractiveGlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
