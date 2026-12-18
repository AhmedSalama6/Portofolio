import { PROJECTS } from '../data/content';
import { ExternalLinkIcon } from './Icons';

export default function WorkSection() {
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          Selected Work
        </h2>
        <span className="font-mono text-xs text-muted">
          <span className="text-amber">06</span> pipelines &amp; models
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {PROJECTS.map((project, idx) => (
          <article
            key={project.id}
            className="group flex flex-col justify-between rounded-xl border border-line bg-surface p-6 transition-colors duration-200 hover:border-teal/45"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 font-mono text-xs">
                  <span className="text-muted/70">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-amber tabular-nums">{project.year}</span>
                </div>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} repository on GitHub`}
                    className="inline-flex items-center gap-1.5 rounded-md border border-line bg-canvas/60 px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-teal/50 hover:text-teal"
                  >
                    <span>Repo</span>
                    <ExternalLinkIcon className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-teal">
                {project.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {project.result}
              </p>
            </div>

            <ul
              aria-label={`${project.title} stack`}
              className="mt-5 flex flex-wrap gap-1.5 border-t border-line/80 pt-4"
            >
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded border border-line bg-canvas/60 px-2 py-0.5 font-mono text-[11px] text-ink/85"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
