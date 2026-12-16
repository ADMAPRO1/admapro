import Link from "next/link";
import { ArrowUpRight, Github } from "@/components/icons";
import type { Project } from "@/lib/site";

export function ProjectCard({ project }: { project: Project }) {
  const statusClass =
    project.status === "Live"
      ? "status-live"
      : project.status === "In Development"
        ? "status-dev"
        : "status-concept";

  return (
    <article className="card-surface p-7 md:p-8 flex flex-col h-full">
      <div className="flex items-start justify-between gap-4 mb-6">
        <span className={`tag ${statusClass}`}>{project.status}</span>
        <span className="text-[0.7rem] tracking-[0.16em] uppercase text-muted">
          {project.category === "software" ? "Software" : "Concept"}
        </span>
      </div>

      <h3 className="text-[1.45rem] font-semibold tracking-tight text-fg leading-snug">
        {project.name}
      </h3>
      <p className="mt-3 text-[0.94rem] leading-7 text-muted flex-1">
        {project.summary}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.technologies.slice(0, 4).map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
        {project.technologies.length > 4 && (
          <span className="tag">+{project.technologies.length - 4}</span>
        )}
      </div>

      <div className="mt-7 pt-5 border-t border-line flex items-center justify-between gap-4">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-2 text-[0.85rem] font-semibold text-fg hover:text-accent transition-colors"
        >
          View project <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
        <div className="flex items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-fg transition-colors"
              aria-label={`${project.name} on GitHub`}
            >
              <Github size={17} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
