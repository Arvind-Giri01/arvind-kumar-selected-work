import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/lib/projects'
import { ProjectArt } from '@/components/project-art'
import { cn } from '@/lib/utils'

interface ProjectCardProps {
  project: Project
  onOpen: (slug: string) => void
  className?: string
  style?: React.CSSProperties
}

export function ProjectCard({ project, onOpen, className, style }: ProjectCardProps) {
  const titleId = `project-title-${project.slug}`
  return (
    <article
      id={`project-${project.slug}`}
      aria-labelledby={titleId}
      style={style}
      className={cn(
        'group relative flex scroll-mt-8 flex-col gap-6 rounded-2xl border border-border bg-card p-4 text-card-foreground transition-[border-color,box-shadow] hover:border-foreground/30 has-[.card-trigger:focus-visible]:ring-2 has-[.card-trigger:focus-visible]:ring-ring has-[.card-trigger:focus-visible]:ring-offset-2 has-[.card-trigger:focus-visible]:ring-offset-background sm:p-5',
        className,
      )}
    >
      <ProjectArt type={project.illustration} className="h-52 sm:h-60" />

      <div className="flex flex-1 flex-col gap-5 px-1 pb-1">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">{project.category}</p>
          <h3 id={titleId} className="text-2xl font-semibold leading-tight tracking-tight text-balance">
            <button
              type="button"
              onClick={() => onOpen(project.slug)}
              aria-haspopup="dialog"
              className="card-trigger text-left outline-none after:absolute after:inset-0 after:rounded-2xl after:content-['']"
            >
              {project.title}
              <span className="sr-only">, view details</span>
            </button>
          </h3>
          <p className="max-w-prose text-pretty leading-relaxed text-muted-foreground">{project.summary}</p>
        </div>

        <dl className="flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-4">
          {project.results.map((result) => (
            <div key={result.label} className="flex flex-col-reverse gap-0.5">
              <dt className="text-xs text-muted-foreground">{result.label}</dt>
              <dd className="font-mono text-lg font-medium tracking-tight">{result.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm text-muted-foreground transition-colors group-hover:text-foreground" aria-hidden="true">
            View details
          </span>
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 inline-flex h-10 items-center gap-1.5 rounded-full bg-foreground px-4 text-sm font-semibold text-background transition-opacity hover:opacity-85"
          >
            Open live demo
            <ArrowUpRight className="size-4" aria-hidden="true" />
            <span className="sr-only">for {project.title} (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  )
}
