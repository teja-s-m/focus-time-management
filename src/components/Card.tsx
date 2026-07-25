import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from './utils'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  icon?: ReactNode
  iconLabel?: string
  iconClassName?: string
}

export function Card({ icon, iconLabel, iconClassName, className, children, ...props }: CardProps) {
  return (
    <div className={cn('rounded-card bg-surface p-4 shadow-sm', className)} {...props}>
      {icon ? (
        <div
          className={cn('mb-3 flex size-9 items-center justify-center rounded-[10px] bg-primary-tint text-primary', iconClassName)}
          aria-label={iconLabel}
          aria-hidden={iconLabel ? undefined : true}
        >
          {icon}
        </div>
      ) : null}
      {children}
    </div>
  )
}
