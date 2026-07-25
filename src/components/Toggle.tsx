import { motion, useReducedMotion } from 'framer-motion'
import { cn } from './utils'

interface ToggleProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
  disabled?: boolean
  className?: string
}

export function Toggle({ checked, onChange, label, disabled = false, className }: ToggleProps) {
  const reduceMotion = useReducedMotion()

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn('inline-flex min-h-11 items-center rounded-full disabled:opacity-50', className)}
    >
      <span className={cn('relative h-7 w-12 rounded-full transition-colors', checked ? 'bg-primary' : 'bg-line')}>
        <motion.span
          className="absolute top-1 size-5 rounded-full bg-white shadow-sm"
          initial={false}
          animate={{ left: checked ? 24 : 4 }}
          transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
        />
      </span>
    </button>
  )
}
