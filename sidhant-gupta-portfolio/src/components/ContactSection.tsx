import React, { useState } from 'react';
import emailjs from '@emailjs/browser'; 
import { motion } from 'framer-motion';
import { Check, Copy, Github, Instagram, Linkedin, Mail, Send, AlertCircle } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolioData';
import { MagneticButton, TiltCard } from './TiltCard';
import { soundEngine } from '../utils/soundEngine';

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

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'fallback'>('idle');
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please add a brief subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const handleCopyEmail = async () => {
    soundEngine.playClick();
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const validationErrors = validate();
  setErrors(validationErrors);

  if (Object.keys(validationErrors).length > 0) return;

  setStatus('submitting');

  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        from_name: form.name,
        from_email: form.email,
        subject: form.subject,
        message: form.message,
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );

    setStatus('sent');

    setForm({
      name: '',
      email: '',
      subject: '',
      message: '',
    });

  } catch (error) {
    console.error('EmailJS error:', error);

    const mailtoUrl = `mailto:${SOCIAL_LINKS.email}?subject=${encodeURIComponent(
      form.subject
    )}&body=${encodeURIComponent(
      `From: ${form.name} (${form.email})\n\n${form.message}`
    )}`;

    window.open(mailtoUrl, '_blank', 'noopener,noreferrer');
    setStatus('fallback');
  }
};

  return (
    <section id="contact" className="relative bg-[#080808] py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C0C0C0]/15 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mb-14 max-w-3xl"
        >
          <p className="font-display text-xs uppercase tracking-[0.34em] text-[#9B72C7]">
            08 / Connect
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-6xl">
            Let&apos;s Create Something Extraordinary.
          </h2>
          <p className="mt-4 font-sans text-base text-[#C0C0C0]">
            Have an interesting idea, an innovative project or an opportunity to collaborate?
            Let&apos;s connect.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column — Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            <TiltCard
              maxTilt={4}
              className="rounded-3xl border border-white/10 bg-[#111111]/85 p-6 luxury-border"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#7952A0]/40 bg-[#7952A0]/15 text-[#9B72C7]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-display text-[11px] uppercase tracking-[0.18em] text-[#C0C0C0]/60">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${SOCIAL_LINKS.email}`}
                      className="mt-0.5 block font-sans text-sm font-medium text-[#F5F5F5] hover:text-[#9B72C7] break-all"
                    >
                      {SOCIAL_LINKS.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#C0C0C0] hover:border-[#7952A0] hover:text-[#F5F5F5]"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
            </TiltCard>

            <div className="grid grid-cols-1 gap-4">
              {[
                {
                  label: 'LinkedIn',
                  value: 'Sidhant Gupta',
                  href: SOCIAL_LINKS.linkedin,
                  icon: <Linkedin className="h-5 w-5" />,
                },
                {
                  label: 'GitHub',
                  value: SOCIAL_LINKS.githubUsername,
                  href: SOCIAL_LINKS.github,
                  icon: <Github className="h-5 w-5" />,
                },
                {
                  label: 'Instagram',
                  value: SOCIAL_LINKS.instagramHandle,
                  href: SOCIAL_LINKS.instagram,
                  icon: <Instagram className="h-5 w-5" />,
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundEngine.playClick()}
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#111111]/75 p-5 transition-all duration-300 hover:border-[#7952A0]/60 hover:bg-[#16131d]"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#080808] text-[#C0C0C0] transition-colors group-hover:text-[#9B72C7]">
                      {social.icon}
                    </div>
                    <div>
                      <p className="font-display text-[11px] uppercase tracking-[0.18em] text-[#C0C0C0]/60">
                        {social.label}
                      </p>
                      <p className="font-display text-sm font-semibold text-[#F5F5F5]">
                        {social.value}
                      </p>
                    </div>
                  </div>
                  <span className="font-display text-xs uppercase tracking-[0.16em] text-[#C0C0C0]/50 transition-transform group-hover:translate-x-1 group-hover:text-[#F5F5F5]">
                    Open &rarr;
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column — Validated Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-white/10 bg-[#111111]/85 p-7 sm:p-9 luxury-border space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-display text-xs uppercase tracking-[0.16em] text-[#C0C0C0]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-white/10 bg-[#080808]/90 px-4 py-3 font-sans text-sm text-[#F5F5F5] placeholder-[#C0C0C0]/35 outline-none transition-colors focus:border-[#7952A0]"
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-display text-xs uppercase tracking-[0.16em] text-[#C0C0C0]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#080808]/90 px-4 py-3 font-sans text-sm text-[#F5F5F5] placeholder-[#C0C0C0]/35 outline-none transition-colors focus:border-[#7952A0]"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-display text-xs uppercase tracking-[0.16em] text-[#C0C0C0]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Collaboration, AI project, or creative inquiry"
                  className="w-full rounded-xl border border-white/10 bg-[#080808]/90 px-4 py-3 font-sans text-sm text-[#F5F5F5] placeholder-[#C0C0C0]/35 outline-none transition-colors focus:border-[#7952A0]"
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-display text-xs uppercase tracking-[0.16em] text-[#C0C0C0]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about what we could build or create together..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#080808]/90 px-4 py-3 font-sans text-sm text-[#F5F5F5] placeholder-[#C0C0C0]/35 outline-none transition-colors focus:border-[#7952A0]"
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <MagneticButton
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#9B72C7]/60 bg-[#7952A0] px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F5F5] transition-all hover:bg-[#8960B3] disabled:opacity-60"
                >
                  <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                  <Send className="h-3.5 w-3.5" />
                </MagneticButton>

                {status === 'sent' && (
                  <p className="font-sans text-xs text-emerald-400">
                    Message sent successfully. Thank you for reaching out!
                  </p>
                )}
                {status === 'fallback' && (
                  <p className="font-sans text-xs text-[#C0C0C0]">
                    Opened your email client to send directly to {SOCIAL_LINKS.email}.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
