import { FormEvent, useState } from 'react';
import { AlertCircle, ExternalLink, Github, Mail, Phone, Send } from 'lucide-react';
import { CONTACT_COPY, PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [mailtoLaunched, setMailtoLaunched] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) {
      nextErrors.subject = 'Please enter a subject.';
    }
    if (!form.message.trim()) {
      nextErrors.message = 'Please enter a message.';
    } else if (form.message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setMailtoLaunched(false);
      return;
    }

    const bodyLines = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      '',
      form.message.trim(),
    ].join('\n');

    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      form.subject.trim(),
    )}&body=${encodeURIComponent(bodyLines)}`;

    setMailtoLaunched(true);
    window.location.href = mailtoHref;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (mailtoLaunched) {
      setMailtoLaunched(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 bg-transparent py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left column: Direct contact details */}
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#D17B56]">
                08 / Contact
              </p>
              <h2
                id="contact-heading"
                className="mt-3 font-display text-3xl text-[#F5F1EA] sm:text-4xl"
              >
                {CONTACT_COPY.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A9A49D]">
                {CONTACT_COPY.description}
              </p>

              <div className="mt-8 space-y-4 border-t border-[#26262E] pt-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#76716B]">
                    Name
                  </p>
                  <p className="mt-1 font-medium text-[#F5F1EA]">
                    {PROFILE.name}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#76716B]">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="editorial-link-underline mt-1 inline-flex items-center gap-2 text-sm font-medium text-[#E6A17E] transition-colors hover:text-[#F5F1EA]"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {PROFILE.email}
                  </a>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#76716B]">
                    Phone
                  </p>
                  <a
                    href={`tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`}
                    className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-[#F5F1EA] transition-colors hover:text-[#E6A17E]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#D17B56]" aria-hidden="true" />
                    {PROFILE.phone}
                  </a>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#76716B]">
                    GitHub
                  </p>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link-underline mt-1 inline-flex items-center gap-2 text-sm font-medium text-[#F5F1EA] transition-colors hover:text-[#E6A17E]"
                  >
                    <Github className="h-4 w-4 shrink-0 text-[#D17B56]" aria-hidden="true" />
                    github.com/{PROFILE.githubHandle}
                    <ExternalLink className="h-3.5 w-3.5 text-[#76716B]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right column: Validated form with transparent mailto fallback */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-[#26262E] bg-[#111114] p-6 sm:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#A9A49D]"
                    >
                      Name <span className="text-[#D17B56]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Your name"
                      className="mt-2 w-full border border-[#26262E] bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-[#F5F1EA] placeholder-[#76716B]/60 transition-colors focus:border-[#D17B56]"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E6A17E]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#A9A49D]"
                    >
                      Email <span className="text-[#D17B56]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@example.com"
                      className="mt-2 w-full border border-[#26262E] bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-[#F5F1EA] placeholder-[#76716B]/60 transition-colors focus:border-[#D17B56]"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E6A17E]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#A9A49D]"
                  >
                    Subject <span className="text-[#D17B56]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    placeholder="Entry-level ML role / Project inquiry"
                    className="mt-2 w-full border border-[#26262E] bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-[#F5F1EA] placeholder-[#76716B]/60 transition-colors focus:border-[#D17B56]"
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E6A17E]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#A9A49D]"
                  >
                    Message <span className="text-[#D17B56]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Share details about the opportunity or project..."
                    className="mt-2 w-full border border-[#26262E] bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-[#F5F1EA] placeholder-[#76716B]/60 transition-colors focus:border-[#D17B56]"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E6A17E]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-[#D17B56] px-5 py-2.5 text-sm font-semibold text-[#0A0A0C] transition-colors hover:bg-[#E6A17E] active:translate-y-px"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Compose Email
                  </button>

                  <p className="text-xs text-[#A9A49D]">
                    Opens your default email client prefilled to{' '}
                    <span className="font-mono text-[#F5F1EA]">{PROFILE.email}</span>.
                  </p>
                </div>

                {mailtoLaunched && (
                  <div
                    role="status"
                    className="mt-4 border border-[#D17B56]/40 bg-[#0A0A0C] p-3.5 text-xs leading-relaxed text-[#F5F1EA]"
                  >
                    Your email client has been opened with a prefilled draft to{' '}
                    <span className="font-mono text-[#E6A17E]">{PROFILE.email}</span>.
                    If it did not open automatically, please email directly.
                  </div>
                )}
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
