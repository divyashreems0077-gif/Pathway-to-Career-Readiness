import { FormEvent, useState } from 'react';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable; direct link remains primary action
    }
  };

  const handleComposeSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const resolvedSubject = subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`;
    const resolvedBody = [
      senderName.trim() ? `From: ${senderName.trim()}` : '',
      '',
      message.trim(),
    ]
      .filter((line, i) => i !== 0 || line !== '')
      .join('\n');

    const mailtoUrl = `${PROFILE.contact.emailHref}?subject=${encodeURIComponent(
      resolvedSubject
    )}&body=${encodeURIComponent(resolvedBody)}`;

    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-slate-100/50 dark:bg-[#080E1E]/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contact Channels */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mb-2">
                Contact
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
                Let&apos;s connect and collaborate.
              </h2>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-400 max-w-xl">
                I welcome conversations around software development, AI/ML learning opportunities,
                and collaborative technical projects. Reach out directly by email, phone, or social
                profiles.
              </p>
            </div>

            <div className="space-y-3">
              {/* Email Card */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B1224] p-4 sm:p-5 flex items-center justify-between gap-4">
                <a
                  href={PROFILE.contact.emailHref}
                  className="flex items-center gap-4 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg"
                >
                  <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Email
                    </div>
                    <div className="text-sm sm:text-base font-medium text-slate-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors truncate">
                      {PROFILE.contact.email}
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.contact.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-400 dark:hover:border-indigo-500 transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone Card */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B1224] p-4 sm:p-5 flex items-center justify-between gap-4">
                <a
                  href={PROFILE.contact.phoneHref}
                  className="flex items-center gap-4 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg"
                >
                  <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Phone
                    </div>
                    <div className="text-sm sm:text-base font-medium text-slate-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors tabular-nums">
                      {PROFILE.contact.phone}
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.contact.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-400 dark:hover:border-indigo-500 transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Profile Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={PROFILE.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-900 dark:text-slate-100 bg-white dark:bg-[#0B1224] border border-slate-200 dark:border-slate-800 hover:border-indigo-500/60 transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-900 dark:text-slate-100 bg-white dark:bg-[#0B1224] border border-slate-200 dark:border-slate-800 hover:border-indigo-500/60 transition-colors whitespace-nowrap shrink-0"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                <span>LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.contact.vercelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-900 dark:text-slate-100 bg-white dark:bg-[#0B1224] border border-slate-200 dark:border-slate-800 hover:border-indigo-500/60 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Vercel Projects</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Direct Email Composer (opens client mail app cleanly without backend) */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleComposeSubmit}
              className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B1224] p-6 sm:p-8 space-y-5"
            >
              <div>
                <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
                  Send a Direct Email
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Draft a note below to open directly in your default email application.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#060B18] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Project collaboration, opportunity, or hello"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#060B18] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message..."
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#060B18] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-y"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 shadow-lg shadow-indigo-600/20 dark:shadow-indigo-950/50 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Open in Email App</span>
                </button>

                <a
                  href={PROFILE.contact.emailHref}
                  className="text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
                >
                  Or email {PROFILE.contact.email} directly
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
