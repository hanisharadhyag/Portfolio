import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import Reveal from './Reveal';

interface FormValues {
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

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = PROFILE.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'absolute';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter your name.';
    } else if (trimmedName.length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!trimmedSubject) {
      nextErrors.subject = 'Please add a subject for your message.';
    } else if (trimmedSubject.length < 3) {
      nextErrors.subject = 'Subject must be at least 3 characters.';
    }

    if (!trimmedMessage) {
      nextErrors.message = 'Please enter a message.';
    } else if (trimmedMessage.length < 10) {
      nextErrors.message = 'Message should be at least 10 characters long.';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedData({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    });
    setValues(INITIAL_VALUES);
  };

  return (
    <section id="contact" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Contact Details */}
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-xs font-medium tracking-wide text-[#7655F7] dark:text-[#A78BFA]">
              Get in Touch
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#11101C] text-balance dark:text-white">
              Contact
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#525260] dark:text-[#A1A1AA]">
              Open to software engineering internships, AI/ML collaborations, and full-stack development projects.
            </p>

            <div className="mt-8 space-y-4">
              {/* Email Card with Copy Button */}
              <div className="rounded-2xl border border-black/[0.08] bg-white p-4 sm:p-5 transition-colors hover:border-[#7655F7]/35 dark:border-white/[0.08] dark:bg-[#161522] dark:hover:border-[#7655F7]/45">
                <p className="text-xs font-medium text-[#525260] dark:text-[#A1A1AA]">
                  Email Address
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2.5 text-sm sm:text-base font-medium text-[#11101C] transition-colors hover:text-[#7655F7] dark:text-white dark:hover:text-[#A78BFA]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#7655F7] dark:text-[#A78BFA]" />
                    <span className="break-all">{PROFILE.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-live="polite"
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7655F7] ${
                      copied
                        ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : 'border-black/[0.08] bg-[#F8F7FC] text-[#11101C] hover:border-[#7655F7]/45 dark:border-white/[0.08] dark:bg-[#101019] dark:text-white'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Phone & Location Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <div className="rounded-2xl border border-black/[0.08] bg-white p-4 sm:p-5 transition-colors hover:border-[#7655F7]/35 dark:border-white/[0.08] dark:bg-[#161522] dark:hover:border-[#7655F7]/45">
                  <p className="text-xs font-medium text-[#525260] dark:text-[#A1A1AA]">
                    Phone
                  </p>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="mt-2 inline-flex items-center gap-2.5 font-mono text-sm sm:text-base font-medium text-[#11101C] tabular-nums transition-colors hover:text-[#7655F7] dark:text-white dark:hover:text-[#A78BFA]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#7655F7] dark:text-[#A78BFA]" />
                    <span>{PROFILE.phone}</span>
                  </a>
                </div>

                <div className="rounded-2xl border border-black/[0.08] bg-white p-4 sm:p-5 transition-colors hover:border-[#7655F7]/35 dark:border-white/[0.08] dark:bg-[#161522] dark:hover:border-[#7655F7]/45">
                  <p className="text-xs font-medium text-[#525260] dark:text-[#A1A1AA]">
                    Location
                  </p>
                  <p className="mt-2 inline-flex items-center gap-2.5 text-sm sm:text-base font-medium text-[#11101C] dark:text-white">
                    <MapPin className="h-4 w-4 shrink-0 text-[#7655F7] dark:text-[#A78BFA]" />
                    <span>{PROFILE.location}</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-black/[0.08] bg-white px-4 py-2 text-sm font-medium text-[#11101C] whitespace-nowrap shrink-0 transition-colors hover:border-[#7655F7]/45 hover:text-[#7655F7] dark:border-white/[0.08] dark:bg-[#161522] dark:text-white dark:hover:border-[#A78BFA]/50 dark:hover:text-[#A78BFA]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-black/[0.08] bg-white px-4 py-2 text-sm font-medium text-[#11101C] whitespace-nowrap shrink-0 transition-colors hover:border-[#7655F7]/45 hover:text-[#7655F7] dark:border-white/[0.08] dark:bg-[#161522] dark:text-white dark:hover:border-[#A78BFA]/50 dark:hover:text-[#A78BFA]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </Reveal>

          {/* Right Column: Interactive Contact Form */}
          <Reveal delayMs={60} className="lg:col-span-7">
            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8 shadow-[0_20px_50px_-20px_rgba(118,85,247,0.18)] dark:border-white/[0.08] dark:bg-[#161522]">
              <h3 className="font-display text-xl font-semibold text-[#11101C] dark:text-white">
                Send a Message
              </h3>
              <p className="mt-1.5 text-sm text-[#525260] dark:text-[#A1A1AA]">
                Share project ideas, internship opportunities, or technical inquiries below.
              </p>

              {submittedData ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <div>
                      <h4 className="font-display text-base font-semibold text-[#11101C] dark:text-white">
                        Message Validated &amp; Ready
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#525260] dark:text-[#D4D4D8]">
                        Thank you, <span className="font-medium text-[#11101C] dark:text-white">{submittedData.name}</span>. Your message regarding{' '}
                        <span className="font-medium text-[#11101C] dark:text-white">&ldquo;{submittedData.subject}&rdquo;</span> has been validated and confirmed. You can also send it directly via your mail client to{' '}
                        <a
                          href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(submittedData.subject)}&body=${encodeURIComponent(submittedData.message)}`}
                          className="font-medium text-[#7655F7] underline underline-offset-2 dark:text-[#A78BFA]"
                        >
                          {PROFILE.email}
                        </a>
                        .
                      </p>

                      <button
                        type="button"
                        onClick={() => setSubmittedData(null)}
                        className="mt-5 inline-flex min-h-[40px] items-center justify-center rounded-lg border border-black/[0.1] bg-white px-4 py-2 text-xs font-medium text-[#11101C] whitespace-nowrap shrink-0 transition-colors hover:border-[#7655F7]/50 dark:border-white/[0.1] dark:bg-[#101019] dark:text-white"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#11101C] dark:text-[#E4E4E7]"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Your name"
                        className={`mt-1.5 block w-full rounded-xl border bg-[#F8F7FC] px-3.5 py-2.5 text-sm text-[#11101C] placeholder:text-[#71717A] transition-all duration-150 focus:border-[#7655F7] focus:outline-none focus:ring-2 focus:ring-[#7655F7]/25 dark:bg-[#101019] dark:text-white dark:placeholder:text-[#71717A] ${
                          errors.name
                            ? 'border-red-500'
                            : 'border-black/[0.08] dark:border-white/[0.08]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#11101C] dark:text-[#E4E4E7]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="you@example.com"
                        className={`mt-1.5 block w-full rounded-xl border bg-[#F8F7FC] px-3.5 py-2.5 text-sm text-[#11101C] placeholder:text-[#71717A] transition-all duration-150 focus:border-[#7655F7] focus:outline-none focus:ring-2 focus:ring-[#7655F7]/25 dark:bg-[#101019] dark:text-white dark:placeholder:text-[#71717A] ${
                          errors.email
                            ? 'border-red-500'
                            : 'border-black/[0.08] dark:border-white/[0.08]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium text-[#11101C] dark:text-[#E4E4E7]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      placeholder="Internship opportunity or project collaboration"
                      className={`mt-1.5 block w-full rounded-xl border bg-[#F8F7FC] px-3.5 py-2.5 text-sm text-[#11101C] placeholder:text-[#71717A] transition-all duration-150 focus:border-[#7655F7] focus:outline-none focus:ring-2 focus:ring-[#7655F7]/25 dark:bg-[#101019] dark:text-white dark:placeholder:text-[#71717A] ${
                        errors.subject
                          ? 'border-red-500'
                          : 'border-black/[0.08] dark:border-white/[0.08]'
                      }`}
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#11101C] dark:text-[#E4E4E7]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Write your message here..."
                      className={`mt-1.5 block w-full resize-y rounded-xl border bg-[#F8F7FC] px-3.5 py-2.5 text-sm text-[#11101C] placeholder:text-[#71717A] transition-all duration-150 focus:border-[#7655F7] focus:outline-none focus:ring-2 focus:ring-[#7655F7]/25 dark:bg-[#101019] dark:text-white dark:placeholder:text-[#71717A] ${
                        errors.message
                          ? 'border-red-500'
                          : 'border-black/[0.08] dark:border-white/[0.08]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-[#525260] dark:text-[#A1A1AA]">
                      Client-side validated before submission.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#7655F7] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 shadow-[0_8px_24px_-6px_rgba(118,85,247,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6845F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7655F7]"
                    >
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
