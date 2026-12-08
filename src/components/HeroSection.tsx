import { useState } from 'react';
import { ArrowDownRight, Check, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { MediaFrame } from './MediaFrame';
import { downloadResumePdf } from '../utils/generateResumePdf';

export function HeroSection() {
  const [downloaded, setDownloaded] = useState(false);

  const handleProjectsScroll = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDownloadResume = () => {
    downloadResumePdf();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 hero-ambient-glow"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Typographic Hierarchy & Actions */}
          <div className="lg:col-span-7 space-y-6">
            <div className="text-sm font-medium text-indigo-600 dark:text-indigo-400 tracking-wide">
              <span>{PROFILE.degreeShort}</span>
              <span aria-hidden="true" className="mx-2 text-slate-400 dark:text-slate-600">
                ·
              </span>
              <span>{PROFILE.university}</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
                {PROFILE.fullName}
              </h1>
              <p className="font-display text-lg sm:text-xl font-medium bg-gradient-to-r from-indigo-600 via-blue-600 to-violet-600 dark:from-indigo-300 dark:via-blue-300 dark:to-violet-300 bg-clip-text text-transparent">
                {PROFILE.professionalTitle}
              </p>
            </div>

            <p className="text-base sm:text-[17px] leading-relaxed text-slate-700 dark:text-slate-300 max-w-2xl">
              {PROFILE.introduction}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleProjectsScroll}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 shadow-lg shadow-indigo-600/20 dark:shadow-indigo-950/50 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer"
              >
                <span>View My Projects</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              {PROFILE.resumeUrl ? (
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700/80 hover:border-indigo-500/60 dark:hover:border-indigo-400/60 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <Download className="w-4 h-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleDownloadResume}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700/80 hover:border-indigo-500/60 dark:hover:border-indigo-400/60 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
                >
                  {downloaded ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                      <span>Resume Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                      <span>Download Resume</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {/* Direct Social & Contact Row */}
            <div className="flex flex-wrap items-center gap-5 pt-3 text-sm text-slate-600 dark:text-slate-400">
              <a
                href={PROFILE.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                /
              </span>

              <a
                href={PROFILE.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                /
              </span>

              <a
                href={PROFILE.contact.emailHref}
                className="inline-flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{PROFILE.contact.email}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Replaceable Profile Frame (renders photo when configured, or clean monogram emblem) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm lg:max-w-md">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-indigo-500/20 via-blue-500/15 to-violet-500/20 blur-2xl opacity-80 dark:opacity-100 pointer-events-none"
              />
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1224] shadow-xl shadow-slate-900/10 dark:shadow-black/40">
                {PROFILE.profileImageUrl ? (
                  <MediaFrame
                    src={PROFILE.profileImageUrl}
                    alt={PROFILE.profileImageAlt}
                    fallbackTitle={PROFILE.fullName}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="relative w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-50 via-indigo-50/70 to-blue-50/80 dark:from-[#0B1224] dark:via-[#111936] dark:to-[#090F22]">
                    {/* Subtle geometric grid lines */}
                    <svg
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full opacity-[0.07] dark:opacity-[0.12] text-indigo-600 dark:text-indigo-400"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <pattern
                          id="hero-grid"
                          width="32"
                          height="32"
                          patternUnits="userSpaceOnUse"
                        >
                          <path
                            d="M 32 0 L 0 0 0 32"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1"
                          />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#hero-grid)" />
                    </svg>

                    <div className="relative z-10 flex flex-col items-center gap-5">
                      <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-indigo-600 via-blue-600 to-violet-600 p-[1.5px] shadow-lg shadow-indigo-600/20">
                        <div className="w-full h-full rounded-[15px] bg-white dark:bg-[#080E1E] flex items-center justify-center">
                          <span className="font-display text-3xl font-bold tracking-tight bg-gradient-to-br from-indigo-600 via-blue-600 to-violet-600 dark:from-indigo-300 dark:via-blue-300 dark:to-violet-300 bg-clip-text text-transparent">
                            DMS
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="font-display text-xl font-semibold text-slate-950 dark:text-white">
                          {PROFILE.fullName}
                        </div>
                        <div className="text-xs font-medium text-indigo-600 dark:text-indigo-300">
                          {PROFILE.degreeShort} · {PROFILE.university}
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800/80 w-44 text-xs font-mono text-slate-500 dark:text-slate-400">
                        AI &amp; ML · Software Dev
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
