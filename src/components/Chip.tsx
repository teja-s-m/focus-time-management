import type { ButtonHTMLAttributes, HTMLAttributes } from 'react'
import { cn } from './utils'

type ChipVariant = 'high' | 'moderate' | 'low' | 'filter'

interface SharedChipProps {
  variant?: ChipVariant
  selected?: boolean
}

const priorityClasses: Record<Exclude<ChipVariant, 'filter'>, string> = {
  high: 'bg-priority-high-bg text-priority-high-fg',
  moderate: 'bg-priority-mod-bg text-priority-mod-fg',
  low: 'bg-priority-low-bg text-priority-low-fg',
}

export type ChipProps = SharedChipProps &
  ({ interactive: true } & ButtonHTMLAttributes<HTMLButtonElement> | { interactive?: false } & HTMLAttributes<HTMLSpanElement>)

export function Chip({ variant = 'low', selected = false, interactive = false, className, children, ...props }: ChipProps) {
  const classes = cn(
    'inline-flex min-h-7 items-center justify-center rounded-chip px-3.5 py-1.5 text-chip',
    variant === 'filter'
      ? selected
        ? 'border border-primary bg-primary text-white'
        : 'border border-line bg-sunken text-ink-2'
      : priorityClasses[variant],
    interactive && 'min-h-11 transition-colors',
    className,
  )

  if (interactive) {
    return (
      <button type="button" className={classes} aria-pressed={variant === 'filter' ? selected : undefined} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
        {children}
      </button>
    )
  }

  return (
    <span className={classes} {...(props as HTMLAttributes<HTMLSpanElement>)}>
      {children}
    </span>
  )
}
