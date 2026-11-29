import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#060B18] py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <div className="font-display text-base font-semibold text-slate-950 dark:text-white">
            {PROFILE.fullName}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {PROFILE.professionalTitle} · © {currentYear}
          </p>
        </div>

        <nav aria-label="Footer Quick Links" className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-slate-600 dark:text-slate-400">
          <a href="#about" className="hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors">
            About
          </a>
          <a href="#education" className="hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors">
            Education
          </a>
          <a href="#skills" className="hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors">
            Projects
          </a>
          <a href="#certifications" className="hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors">
            Certifications
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-300 hover:border-indigo-400/60 transition-colors"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-300 hover:border-indigo-400/60 transition-colors"
          >
            <Linkedin className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.contact.emailHref}
            aria-label="Email"
            className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-300 hover:border-indigo-400/60 transition-colors"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.contact.phoneHref}
            aria-label="Phone"
            className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-300 hover:border-indigo-400/60 transition-colors"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
