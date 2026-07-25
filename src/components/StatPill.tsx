import type { ReactNode } from 'react'
import { cn } from './utils'

interface StatPillProps {
  value: string | number
  label: string
  icon?: ReactNode
  celebration?: boolean
  stacked?: boolean
  className?: string
}

export function StatPill({ value, label, icon, celebration = false, stacked = false, className }: StatPillProps) {
  if (stacked) {
    return (
      <div className={cn('flex min-h-[76px] flex-col justify-center rounded-card bg-surface px-3 py-3 shadow-sm', className)}>
        <div className={cn('flex items-center gap-1.5 tabular-nums text-[18px] font-semibold leading-tight', celebration ? 'text-accent' : 'text-ink')}>
          {icon ? <span aria-hidden="true">{icon}</span> : null}
          <span>{value}</span>
        </div>
        <span className="mt-1 text-caption text-ink-2">{label}</span>
      </div>
    )
  }

  return (
    <div className={cn('inline-flex min-h-11 items-center gap-2 rounded-chip bg-sunken px-3 py-2', className)}>
      {icon ? <span className={celebration ? 'text-accent' : 'text-primary'}>{icon}</span> : null}
      <span className="tabular-nums text-body font-semibold text-ink">{value}</span>
      <span className="text-caption text-ink-2">{label}</span>
    </div>
  )
}
