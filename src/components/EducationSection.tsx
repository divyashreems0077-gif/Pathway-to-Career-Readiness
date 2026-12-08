import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/education';

export function EducationSection() {
  return (
    <section
      id="education"
      className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-100/50 dark:bg-[#080E1E]/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mb-2">
            Education
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
            Academic progression &amp; foundation.
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Consistent academic results leading into specialized undergraduate study in Artificial
            Intelligence and Machine Learning.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative max-w-4xl">
          {/* Hairline Vertical Track */}
          <div
            aria-hidden="true"
            className="absolute left-5 sm:left-6 top-3 bottom-3 w-px bg-gradient-to-b from-indigo-500/70 via-blue-500/40 to-slate-300 dark:to-slate-800"
          />

          <ol className="space-y-8">
            {EDUCATION.map((entry) => (
              <li key={entry.id} className="relative pl-14 sm:pl-16">
                {/* Timeline Marker Node */}
                <div
                  aria-hidden="true"
                  className={`absolute left-0 top-1.5 w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center border ${
                    entry.isCurrent
                      ? 'bg-gradient-to-br from-indigo-600 to-blue-600 border-indigo-400/50 text-white shadow-md shadow-indigo-600/20'
                      : 'bg-white dark:bg-[#0B1224] border-slate-200 dark:border-slate-800 text-indigo-600 dark:text-indigo-400'
                  }`}
                >
                  <GraduationCap className="w-5 h-5" />
                </div>

                {/* Timeline Card */}
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B1224] p-6 sm:p-7 transition-colors duration-150 hover:border-indigo-400/50 dark:hover:border-indigo-500/40">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                        {entry.period}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
                        {entry.institution}
                      </h3>
                      <p className="text-sm font-medium text-indigo-600 dark:text-indigo-300">
                        {entry.degree}
                        {entry.specialization ? ` · ${entry.specialization}` : ''}
                      </p>
                    </div>

                    {/* Score / Current Stage Highlight */}
                    <div className="sm:text-right shrink-0">
                      <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {entry.statusOrScoreLabel}
                      </div>
                      <div className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white tabular-nums">
                        {entry.statusOrScoreValue}
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {entry.details}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
