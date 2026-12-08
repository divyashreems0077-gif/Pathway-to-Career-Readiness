import { PROFILE } from '../data/profile';
import { HIGHLIGHTS } from '../data/highlights';

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: About Me Prose */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mb-2">
                About Me
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
                Engineering mindset rooted in AI, software &amp; steady curiosity.
              </h2>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right Column: Academic & Professional Highlights */}
          <div className="lg:col-span-7">
            <div className="mb-6">
              <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
                Academic &amp; Technical Highlights
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Key academic milestones and core engineering focus areas.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B1224] p-5 transition-colors duration-150 hover:border-indigo-400/50 dark:hover:border-indigo-500/40"
                >
                  <div className="font-display text-xl font-bold tracking-tight text-indigo-600 dark:text-indigo-300 tabular-nums">
                    {item.metric}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {item.label}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
