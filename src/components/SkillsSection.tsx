import { Code2, Database, Globe, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategoryIcon } from '../data/skills';

function renderCategoryIcon(icon: SkillCategoryIcon) {
  switch (icon) {
    case 'code':
      return <Code2 className="w-5 h-5" aria-hidden="true" />;
    case 'globe':
      return <Globe className="w-5 h-5" aria-hidden="true" />;
    case 'database':
      return <Database className="w-5 h-5" aria-hidden="true" />;
    case 'wrench':
      return <Wrench className="w-5 h-5" aria-hidden="true" />;
  }
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mb-2">
            Technical Skills
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
            Core languages, web technologies &amp; engineering tools.
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Technologies and concepts I use to build software, structure data, and ship web
            applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B1224] p-6 flex flex-col justify-between transition-colors duration-150 hover:border-indigo-400/50 dark:hover:border-indigo-500/40"
            >
              <div>
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 mb-5">
                  {renderCategoryIcon(category.icon)}
                </div>

                <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
                  {category.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {category.subtitle}
                </p>

                <ul className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-2.5">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="text-sm font-medium text-slate-800 dark:text-slate-200 flex items-center justify-between"
                    >
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
