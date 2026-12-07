import { GithubIcon } from '@/components/github-icon'
import { GITHUB_URL } from '@/lib/projects'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>Arvind Kumar — Selected Work</p>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-medium text-foreground underline-offset-4 hover:underline"
        >
          <GithubIcon className="size-4" aria-hidden="true" />
          github.com/Arvind-Giri01
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </footer>
  )
}
