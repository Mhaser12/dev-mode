import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  buildMailtoHref,
  formatContactBrief,
  validateContactForm,
  type ContactFormValues,
} from '../utils/validation';

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  projectType: 'Full-Stack Web App',
  message: '',
};

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [draftHref, setDraftHref] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [briefCopied, setBriefCopied] = useState(false);

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (draftHref) {
      setDraftHref(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateContactForm(values);
    if (!result.valid) {
      setErrors(result.errors);
      setDraftHref(null);
      return;
    }

    setErrors({});
    setDraftHref(buildMailtoHref(PROFILE.email, values));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      setEmailCopied(false);
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formatContactBrief(values));
      setBriefCopied(true);
      window.setTimeout(() => setBriefCopied(false), 1800);
    } catch {
      setBriefCopied(false);
    }
  };

  return (
    <section id="contact" className="border-b border-[#262626] bg-[#090909] py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Dramatic Call to Action */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C6FF00]">
                07. Contact
              </p>
              <motion.h2
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="chaos-headline mt-4 font-display text-[clamp(3.6rem,8vw,6.8rem)] font-black uppercase leading-[0.86] tracking-[-0.02em] text-[#F5F3EE]"
                style={{ textWrap: 'balance' }}
              >
                HAVE A CRAZY
                <br />
                IDEA?
                <br />
                <span className="text-[#FF4D00]">LET&apos;S BUILD IT.</span>
              </motion.h2>

              <p className="mt-6 max-w-md text-base leading-relaxed text-[#C8C6BE]">
                Whether it is a sharp web concept, a full-stack application, or an experimental
                digital product — drop the details below and let&apos;s make it real.
              </p>
            </div>

            {/* Large Animated Email CTA & Social Links */}
            <div className="mt-10 space-y-6 border-t border-[#262626] pt-8">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9D9B95]">
                  Direct Email (Editable Placeholder)
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    data-cursor="LET'S TALK"
                    className="group inline-flex items-center gap-2 font-display text-3xl font-black uppercase tracking-[0.01em] text-[#C6FF00] transition-colors hover:text-[#F5F3EE] sm:text-4xl"
                  >
                    {PROFILE.email}
                    <ArrowUpRight
                      size={22}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#262626] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#C8C6BE] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
                  >
                    {emailCopied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
                    {emailCopied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="inline-flex min-h-[42px] items-center gap-2 border border-[#262626] px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] text-[#F5F3EE] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
                >
                  <Linkedin size={14} aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="inline-flex min-h-[42px] items-center gap-2 border border-[#262626] px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] text-[#F5F3EE] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
                >
                  <Github size={14} aria-hidden="true" />
                  GitHub
                </a>
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#C6FF00]">
                  {PROFILE.availability}
                </span>
              </div>
            </div>
          </div>

          {/* Right Contact Form (Honest client-side validation + email draft dispatch) */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="chaos-frame border border-[#262626] bg-[#121212] p-6 md:p-8"
            >
              <div className="mb-6 flex items-center justify-between border-b border-[#262626] pb-4 font-mono text-xs uppercase tracking-[0.12em]">
                <span className="text-[#F5F3EE]">Project Inquiry</span>
                <span className="text-[#9D9B95]">Client-side draft</span>
              </div>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#C8C6BE]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Alex Morgan"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="mt-2 min-h-[46px] w-full border border-[#262626] bg-[#090909] px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#5C5A54] focus:border-[#C6FF00] focus:outline-none"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 font-mono text-[11px] text-[#FF4D00]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#C8C6BE]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@domain.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="mt-2 min-h-[46px] w-full border border-[#262626] bg-[#090909] px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#5C5A54] focus:border-[#C6FF00] focus:outline-none"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 font-mono text-[11px] text-[#FF4D00]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-scope"
                    className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#C8C6BE]"
                  >
                    Project Scope
                  </label>
                  <select
                    id="contact-scope"
                    value={values.projectType}
                    onChange={(e) => handleChange('projectType', e.target.value)}
                    className="mt-2 min-h-[46px] w-full border border-[#262626] bg-[#090909] px-4 py-3 text-sm text-[#F5F3EE] focus:border-[#C6FF00] focus:outline-none"
                  >
                    <option value="Full-Stack Web App">Full-Stack Web App</option>
                    <option value="Brand / Editorial Website">Brand / Editorial Website</option>
                    <option value="Interactive Frontend Experience">Interactive Frontend Experience</option>
                    <option value="Collaboration / Role">Collaboration / Role</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#C8C6BE]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Tell me what we are building, timeline, or goals..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className="mt-2 w-full resize-y border border-[#262626] bg-[#090909] px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#5C5A54] focus:border-[#C6FF00] focus:outline-none"
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 font-mono text-[11px] text-[#FF4D00]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#C6FF00] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#090909] transition-colors hover:bg-[#F5F3EE]"
                >
                  <Send size={14} aria-hidden="true" />
                  Prepare Message Draft
                </button>
              </div>

              {/* Honest draft ready state (does NOT falsely claim server delivery) */}
              {draftHref && (
                <div
                  role="status"
                  className="mt-6 border border-[#C6FF00] bg-[#C6FF00]/10 p-4 text-xs leading-relaxed text-[#F5F3EE]"
                >
                  <p className="font-mono font-bold uppercase tracking-[0.1em] text-[#C6FF00]">
                    Draft Validated — Ready to Dispatch
                  </p>
                  <p className="mt-1.5 text-[#D6D4CC]">
                    No backend email service is connected yet, so nothing has been silently sent.
                    Open this pre-filled draft in your email app or copy the brief below.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={draftHref}
                      className="inline-flex min-h-[38px] items-center gap-1.5 bg-[#C6FF00] px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#090909] hover:bg-[#F5F3EE]"
                    >
                      <Mail size={13} aria-hidden="true" />
                      Open Email Client
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#C6FF00] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#C6FF00] hover:bg-[#C6FF00] hover:text-[#090909]"
                    >
                      {briefCopied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                      {briefCopied ? 'Brief Copied' : 'Copy Brief'}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
