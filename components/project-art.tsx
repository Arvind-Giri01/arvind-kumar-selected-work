import type { Illustration } from '@/lib/projects'
import { cn } from '@/lib/utils'

function ChartArt() {
  const bars = [38, 62, 46, 78, 56, 90]
  return (
    <div className="absolute inset-x-[12%] bottom-[18%] top-[16%] flex items-end gap-[6%] border-b-2 border-foreground/70">
      {bars.map((height, index) => (
        <div key={index} className="relative flex flex-1 flex-col items-center justify-end" style={{ height: '100%' }}>
          <span
            className={cn(
              'mb-2 size-2 rounded-full',
              index >= 2 ? 'bg-primary' : 'bg-foreground/70',
            )}
          />
          <div
            className={cn(
              'w-full rounded-t-sm',
              index >= 2 ? 'bg-primary' : 'bg-foreground/80',
            )}
            style={{ height: `${height}%` }}
          />
        </div>
      ))}
    </div>
  )
}

const shieldClip = 'polygon(50% 0%, 100% 14%, 100% 52%, 50% 100%, 0% 52%, 0% 14%)'

function ShieldArt() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative aspect-[5/6] w-[34%] max-w-40">
        <div className="absolute inset-0 bg-foreground/85" style={{ clipPath: shieldClip }} />
        <div className="absolute inset-[9%] bg-primary" style={{ clipPath: shieldClip }} />
        <div className="absolute left-1/2 top-[44%] h-[26%] w-[14%] -translate-x-1/2 -translate-y-1/2 rotate-45 border-b-[5px] border-r-[5px] border-card" />
      </div>
      <div className="absolute left-[14%] top-1/2 flex -translate-y-1/2 flex-col gap-2">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="h-1.5 w-8 rounded-full bg-foreground/25" />
        ))}
      </div>
      <div className="absolute right-[14%] top-1/2 flex -translate-y-1/2 flex-col gap-2">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="h-1.5 w-8 rounded-full bg-primary/50" />
        ))}
      </div>
    </div>
  )
}

function RouteArt() {
  const segments = [
    { kind: 'h', left: 12, top: 74, size: 24 },
    { kind: 'v', left: 36, top: 44, size: 30 },
    { kind: 'h', left: 36, top: 44, size: 28 },
    { kind: 'v', left: 64, top: 22, size: 22 },
    { kind: 'h', left: 64, top: 22, size: 24 },
  ] as const
  const stops = [
    { left: 12, top: 74 },
    { left: 36, top: 74 },
    { left: 36, top: 44 },
    { left: 64, top: 44 },
    { left: 88, top: 22 },
  ]
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-[10%] rounded-md border border-foreground/15" />
      <div className="absolute left-[10%] right-[10%] top-1/2 h-px bg-foreground/10" />
      <div className="absolute bottom-[10%] left-1/2 top-[10%] w-px bg-foreground/10" />
      {segments.map((s, i) => (
        <span
          key={i}
          className={cn(
            'absolute border-dashed border-foreground/70',
            s.kind === 'h' ? 'h-0 border-t-2' : 'w-0 border-l-2',
          )}
          style={
            s.kind === 'h'
              ? { left: `${s.left}%`, top: `${s.top}%`, width: `${s.size}%` }
              : { left: `${s.left}%`, top: `${s.top}%`, height: `${s.size}%` }
          }
        />
      ))}
      {stops.map((stop, i) => (
        <span
          key={i}
          className={cn(
            'absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-foreground',
            i === stops.length - 1 ? 'size-5 bg-primary' : 'size-3.5 bg-card',
          )}
          style={{ left: `${stop.left}%`, top: `${stop.top}%` }}
        />
      ))}
    </div>
  )
}

function SignalArt() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative flex size-[62%] max-h-56 max-w-56 items-center justify-center">
        <span className="pulse-ring absolute inset-[22%] rounded-full border-2 border-primary" />
        <span className="absolute inset-0 rounded-full border border-foreground/15" />
        <span className="absolute inset-[16%] rounded-full border border-foreground/25" />
        <span className="absolute inset-[32%] rounded-full border-2 border-foreground/50" />
        <span className="relative size-[14%] rounded-full bg-primary" />
        <span className="absolute left-[18%] top-[30%] size-2.5 rounded-full bg-foreground/80" />
        <span className="absolute bottom-[20%] right-[16%] size-2.5 rounded-full bg-foreground/80" />
        <span className="absolute right-[26%] top-[12%] size-2.5 rounded-full bg-foreground/80" />
      </div>
    </div>
  )
}

const artByType: Record<Illustration, () => React.JSX.Element> = {
  chart: ChartArt,
  shield: ShieldArt,
  route: RouteArt,
  signal: SignalArt,
}

export function ProjectArt({ type, className }: { type: Illustration; className?: string }) {
  const Art = artByType[type]
  return (
    <div
      aria-hidden="true"
      className={cn('relative overflow-hidden rounded-lg bg-muted', className)}
      style={{
        backgroundImage:
          'radial-gradient(circle at 1px 1px, color-mix(in oklch, var(--foreground) 12%, transparent) 1px, transparent 0)',
        backgroundSize: '18px 18px',
      }}
    >
      <Art />
    </div>
  )
}
