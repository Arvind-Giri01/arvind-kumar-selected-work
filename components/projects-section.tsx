'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { RotateCcw, Search, X } from 'lucide-react'
import { CATEGORIES, matchesQuery, projects, type Category } from '@/lib/projects'
import { ProjectCard } from '@/components/project-card'
import { ProjectDialog } from '@/components/project-dialog'
import { cn } from '@/lib/utils'

type Filter = Category | 'All'
const FILTERS: Filter[] = ['All', ...CATEGORIES]

function slugFromHash(hash: string) {
  const match = hash.match(/^#project-(.+)$/)
  if (!match) return null
  return projects.some((p) => p.slug === match[1]) ? match[1] : null
}

function spanFor(index: number, total: number) {
  const isLoneLast = total % 2 === 1 && index === total - 1
  if (isLoneLast) return 'md:col-span-2 lg:col-span-12'
  return index % 4 === 0 || index % 4 === 3 ? 'lg:col-span-7' : 'lg:col-span-5'
}

export function ProjectsSection() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('All')
  const [openSlug, setOpenSlug] = useState<string | null>(null)
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const sync = () => setOpenSlug(slugFromHash(window.location.hash))
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (target?.closest('input, textarea, select, [contenteditable="true"], dialog')) return
      event.preventDefault()
      searchRef.current?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const searched = useMemo(() => projects.filter((p) => matchesQuery(p, query)), [query])
  const visible = useMemo(
    () => (filter === 'All' ? searched : searched.filter((p) => p.category === filter)),
    [searched, filter],
  )
  const countFor = (f: Filter) => (f === 'All' ? searched.length : searched.filter((p) => p.category === f).length)

  const isFiltered = query.trim() !== '' || filter !== 'All'
  const openProject = projects.find((p) => p.slug === openSlug) ?? null

  function reset() {
    setQuery('')
    setFilter('All')
    searchRef.current?.focus()
  }

  function open(slug: string) {
    window.history.replaceState(null, '', `#project-${slug}`)
    setOpenSlug(slug)
  }

  function close() {
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
    setOpenSlug(null)
  }

  const trimmed = query.trim()
  const statusText = isFiltered
    ? `Showing ${visible.length} of ${projects.length} projects${filter !== 'All' ? ` in ${filter}` : ''}${trimmed ? ` matching “${trimmed}”` : ''}`
    : `${projects.length} projects`

  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-4 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-20 sm:px-8 lg:py-28">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-xl flex-col gap-3">
            <h2 id="work-heading" className="text-balance text-4xl font-semibold tracking-tighter sm:text-5xl">
              Selected work
            </h2>
            <p className="text-pretty leading-relaxed text-muted-foreground">
              Four live projects. Each one ships with a measurable outcome you can open and check yourself.
            </p>
          </div>

          <form role="search" onSubmit={(e) => e.preventDefault()} className="w-full lg:max-w-sm">
            <label htmlFor="project-search" className="mb-2 block text-sm font-medium">
              Search projects
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                ref={searchRef}
                id="project-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape' && query) {
                    e.preventDefault()
                    setQuery('')
                  }
                }}
                placeholder="Try “sql”, “game”, or “refund”"
                aria-describedby="search-hint"
                autoComplete="off"
                spellCheck={false}
                className="h-12 w-full rounded-full border border-input bg-card pl-11 pr-12 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-ring [&::-webkit-search-cancel-button]:hidden"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    searchRef.current?.focus()
                  }}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              ) : (
                <kbd
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 rounded border border-border px-1.5 font-mono text-xs text-muted-foreground sm:block"
                >
                  /
                </kbd>
              )}
            </div>
            <p id="search-hint" className="sr-only">
              Press slash to focus search. Press Escape to clear.
            </p>
          </form>
        </div>

        <div className="flex flex-col gap-4 border-y border-border py-4 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const active = filter === f
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f)}
                  className={cn(
                    'inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors',
                    active
                      ? 'border-foreground bg-foreground text-background'
                      : 'border-border text-foreground hover:border-foreground/40',
                  )}
                >
                  {f}
                  <span className={cn('font-mono text-xs', active ? 'text-background/70' : 'text-muted-foreground')}>
                    {countFor(f)}
                  </span>
                </button>
              )
            })}
          </div>
          <div className="flex items-center gap-3">
            <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
              {statusText}
            </p>
            {isFiltered && visible.length > 0 ? (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline-offset-4 hover:underline"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Reset
              </button>
            ) : null}
          </div>
        </div>

        {visible.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
            {visible.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                onOpen={open}
                className={cn('rise', spanFor(index, visible.length))}
                style={{ animationDelay: `${index * 70}ms` }}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-start gap-4 rounded-2xl border border-dashed border-input bg-card px-6 py-14 sm:items-center sm:text-center">
            <p className="text-xl font-semibold tracking-tight">No projects match</p>
            <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
              {'Nothing in '}
              <span className="text-foreground">{filter === 'All' ? 'any category' : filter}</span>
              {trimmed ? (
                <>
                  {' matches “'}
                  <span className="text-foreground">{trimmed}</span>
                  {'”.'}
                </>
              ) : (
                '.'
              )}{' '}
              Try a different term or clear the filters.
            </p>
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-semibold text-background transition-opacity hover:opacity-85"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Reset search and filters
            </button>
          </div>
        )}
      </div>

      <ProjectDialog project={openProject} onClose={close} />
    </section>
  )
}
