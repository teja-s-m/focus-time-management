import { motion, useReducedMotion } from 'framer-motion'
import { cn } from './utils'

interface ProgressBarProps {
  value: number
  label?: string
  className?: string
}

export function ProgressBar({ value, label = 'Progress', className }: ProgressBarProps) {
  const safeValue = Math.max(0, Math.min(100, value))
  const reduceMotion = useReducedMotion()

  return (
    <div
      className={cn('h-2 w-full overflow-hidden rounded-[4px] bg-sunken', className)}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(safeValue)}
    >
      <motion.div
        className="h-full rounded-[4px] bg-primary"
        initial={false}
        animate={{ width: `${safeValue}%` }}
        transition={{ duration: reduceMotion ? 0 : 0.36, ease: 'easeOut' }}
      />
    </div>
  )
}
