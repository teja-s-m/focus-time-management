import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from './utils'

interface ListRowProps {
  title: string
  subtitle?: string
  leading?: ReactNode
  leadingClassName?: string
  trailing?: ReactNode
  onClick?: () => void
  className?: string
}

export function ListRow({ title, subtitle, leading, leadingClassName, trailing, onClick, className }: ListRowProps) {
  const content = (
    <>
      {leading ? <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-primary-tint text-primary', leadingClassName)}>{leading}</span> : null}
      <span className="min-w-0 flex-1 text-left">
        <span className="block truncate text-body font-semibold text-ink">{title}</span>
        {subtitle ? <span className="mt-0.5 block truncate text-caption text-ink-3">{subtitle}</span> : null}
      </span>
      {trailing ?? (onClick ? <ChevronRight className="text-ink-3" size={18} aria-hidden="true" /> : null)}
    </>
  )

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={cn('flex min-h-11 w-full items-center gap-3 rounded-input py-2 text-left', className)}>
        {content}
      </button>
    )
  }

  return <div className={cn('flex min-h-11 w-full items-center gap-3 py-2', className)}>{content}</div>
}
