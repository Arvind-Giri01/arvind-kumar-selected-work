import { ArrowDown } from 'lucide-react'
import { GithubIcon } from '@/components/github-icon'
import { GITHUB_URL, projects } from '@/lib/projects'
import { ThemeToggle } from '@/components/theme-toggle'

function finalResult(slug: string) {
  const project = projects.find((p) => p.slug === slug)
  return project?.results[project.results.length - 1]
}

export function Hero() {
  return (
    <header className="bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-6xl flex-col px-5 sm:px-8">
        <nav aria-label="Primary" className="flex items-center justify-between gap-4 py-6">
          <a href="#top" className="text-sm font-semibold tracking-tight">
            Arvind Kumar
          </a>
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="#work"
              className="rounded-full px-3 py-2 text-sm text-ink-muted transition-colors hover:text-ink-foreground"
            >
              Work
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-ink-muted transition-colors hover:text-ink-foreground"
            >
              <GithubIcon className="size-4" aria-hidden="true" />
              <span>GitHub</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <ThemeToggle />
          </div>
        </nav>

        <div id="top" className="grid grid-cols-1 gap-14 pb-20 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-28">
          <div className="flex min-w-0 flex-col gap-8 lg:col-span-7">
            <p className="rise font-mono text-xs uppercase tracking-[0.2em] text-ink-accent">
              Arvind Kumar — Selected Work
            </p>
            <h1
              className="rise text-balance text-5xl font-semibold leading-[0.95] tracking-tighter sm:text-7xl lg:text-8xl"
              style={{ animationDelay: '80ms' }}
            >
              Building software you can <span className="text-ink-accent">test.</span>
            </h1>
            <p
              className="rise max-w-xl text-pretty text-lg leading-relaxed text-ink-muted"
              style={{ animationDelay: '160ms' }}
            >
              I build interactive web projects and evaluation tools, with a focus on real data and clear results.
            </p>
            <div className="rise flex flex-wrap items-center gap-3" style={{ animationDelay: '240ms' }}>
              <a
                href="#work"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-ink-accent px-6 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
              >
                View selected work
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-ink-border px-6 text-sm font-semibold transition-colors hover:bg-ink-foreground/10"
              >
                <GithubIcon className="size-4" aria-hidden="true" />
                Arvind-Giri01
                <span className="sr-only">on GitHub (opens in a new tab)</span>
              </a>
            </div>
          </div>

          <div className="rise min-w-0 lg:col-span-5 lg:self-end" style={{ animationDelay: '320ms' }}>
            <div className="rounded-xl border border-ink-border p-5 font-mono text-sm sm:p-6">
              <p className="mb-4 text-xs text-ink-muted">
                <span aria-hidden="true">$ </span>final results
              </p>
              <ul className="flex flex-col gap-3">
                {projects.map((project) => {
                  const result = finalResult(project.slug)
                  return (
                    <li key={project.slug}>
                      <a
                        href={`#project-${project.slug}`}
                        className="group flex items-baseline justify-between gap-4 rounded-sm"
                      >
                        <span className="flex min-w-0 items-baseline gap-3">
                          <span className="text-ink-accent" aria-hidden="true">
                            ✓
                          </span>
                          <span className="truncate text-ink-foreground underline-offset-4 group-hover:underline">
                            {project.title}
                          </span>
                        </span>
                        {result ? (
                          <span className="shrink-0 text-ink-muted">
                            <span className="sr-only">{result.label}: </span>
                            {result.value}
                          </span>
                        ) : null}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
