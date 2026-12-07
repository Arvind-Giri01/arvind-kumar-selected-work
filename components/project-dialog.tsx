'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Link as LinkIcon, X } from 'lucide-react'
import type { Project } from '@/lib/projects'
import { ProjectArt } from '@/components/project-art'

type CopyState = 'idle' | 'copied' | 'error'

interface ProjectDialogProps {
  project: Project | null
  onClose: () => void
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
  }, [project])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-dialog-title"
      aria-describedby="project-dialog-description"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl border border-border bg-popover p-0 text-popover-foreground shadow-2xl"
    >
      {project ? <DialogBody key={project.slug} project={project} onRequestClose={() => dialogRef.current?.close()} /> : null}
    </dialog>
  )
}

function DialogBody({ project, onRequestClose }: { project: Project; onRequestClose: () => void }) {
  const [copyState, setCopyState] = useState<CopyState>('idle')
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const shareUrl =
    typeof window === 'undefined'
      ? `#project-${project.slug}`
      : `${window.location.origin}${window.location.pathname}#project-${project.slug}`

  useEffect(() => {
    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current)
    }
  }, [])

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopyState('copied')
    } catch {
      setCopyState('error')
    }
    if (resetTimer.current) clearTimeout(resetTimer.current)
    resetTimer.current = setTimeout(() => setCopyState('idle'), 2400)
  }

  return (
    <div className="flex flex-col gap-6 p-5 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">{project.category}</p>
          <h2 id="project-dialog-title" className="text-balance text-3xl font-semibold leading-tight tracking-tight">
            {project.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onRequestClose}
          aria-label="Close project details"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border transition-colors hover:bg-muted"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>

      <ProjectArt type={project.illustration} className="h-44 sm:h-52" />

      <p id="project-dialog-description" className="text-pretty leading-relaxed text-muted-foreground">
        {project.description}
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <section aria-labelledby="dialog-highlights" className="flex flex-col gap-3">
          <h3 id="dialog-highlights" className="text-sm font-semibold">
            What it does
          </h3>
          <ul className="flex flex-col gap-2 text-sm leading-relaxed">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="dialog-results" className="flex flex-col gap-3">
          <h3 id="dialog-results" className="text-sm font-semibold">
            Results
          </h3>
          <dl className="flex flex-col divide-y divide-border rounded-lg border border-border">
            {project.results.map((result) => (
              <div key={result.label} className="flex items-baseline justify-between gap-4 px-4 py-2.5">
                <dt className="text-sm text-muted-foreground">{result.label}</dt>
                <dd className="font-mono font-medium">{result.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <div className="flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center">
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Open live demo
          <ArrowUpRight className="size-4" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <button
          type="button"
          onClick={copyLink}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border px-5 text-sm font-semibold transition-colors hover:bg-muted"
        >
          {copyState === 'copied' ? (
            <Check className="size-4 text-primary" aria-hidden="true" />
          ) : (
            <LinkIcon className="size-4" aria-hidden="true" />
          )}
          {copyState === 'copied' ? 'Link copied' : 'Copy project link'}
        </button>
        <p role="status" aria-live="polite" className="min-w-0 text-sm text-muted-foreground sm:ml-auto">
          {copyState === 'copied' ? <span className="sr-only">Project link copied to clipboard</span> : null}
          {copyState === 'error' ? (
            <span className="break-all">
              {"Couldn't access the clipboard. Copy this link: "}
              <span className="font-mono text-foreground">{shareUrl}</span>
            </span>
          ) : null}
        </p>
      </div>
    </div>
  )
}
