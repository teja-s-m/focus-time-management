import type { HTMLAttributes } from 'react'
import { cn } from './utils'

export function SectionLabel({ className, children, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2 className={cn('text-section-label uppercase text-ink-2', className)} {...props}>
      {children}
    </h2>
  )
}
