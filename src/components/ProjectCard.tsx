
import { ExternalLink, Github, Maximize2 } from 'lucide-react';
import { Project } from '../data/projects';
import { MediaFrame } from './MediaFrame';

interface ProjectCardProps {
  project: Project;
  onPreview: (project: Project) => void;
}

export function ProjectCard({ project, onPreview }: ProjectCardProps) {
  return (
    <article className="group rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B1224] overflow-hidden flex flex-col transition-colors duration-150 hover:border-indigo-400/60 dark:hover:border-indigo-500/50">

      {/* Main Project Image */}
      <button
        type="button"
        onClick={() => onPreview(project)}
        aria-label={`Preview ${project.title}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-[#060B18] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
      >
        <MediaFrame
          src={project.imageUrl}
          alt={project.imageAlt}
          fallbackTitle={project.title}
          className="w-full h-full"
          imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-950/75 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-150 backdrop-blur-sm">
          <Maximize2 className="w-4 h-4" />
        </span>
      </button>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          <div className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
            {project.category}
          </div>

          <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
            {project.title}
          </h3>

          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {project.description}
          </p>

          {/* Screenshot Gallery */}
          {project.screenshots && project.screenshots.length > 1 && (
            <div className="pt-3">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 mb-3">
                Project Screenshots
              </p>

              <div className="grid grid-cols-3 gap-2">
                {project.screenshots.map((screenshot, index) => (
                  <button
                    key={screenshot.src}
                    type="button"
                    onClick={() => onPreview(project)}
                    aria-label={`View ${screenshot.alt}`}
                    className="aspect-video overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <img
                      src={screenshot.src}
                      alt={screenshot.alt}
                      loading="lazy"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Technologies */}
          <div className="pt-1 text-xs font-mono text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-1">
            {project.technologies.map((tech, index) => (
              <span key={tech} className="inline-flex items-center gap-2">
                {index > 0 && (
                  <span className="text-slate-300 dark:text-slate-700">·</span>
                )}
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Project Links */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-slate-900 dark:text-slate-100 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 hover:border-indigo-500/60 transition-colors whitespace-nowrap shrink-0"
          >
            <Github className="w-4 h-4" />
            <span>View on GitHub</span>
          </a>

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 transition-all whitespace-nowrap shrink-0"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
