import { Check } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from './utils'

interface TaskCheckboxProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
  showLabel?: boolean
  className?: string
}

export function TaskCheckbox({ checked, onChange, label, showLabel = true, className }: TaskCheckboxProps) {
  const reduceMotion = useReducedMotion()

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn('flex min-h-11 min-w-11 items-center gap-3 rounded-input text-body', className)}
    >
      <motion.span
        aria-hidden="true"
        animate={{ scale: checked && !reduceMotion ? [1, 0.9, 1] : 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.18 }}
        className={cn(
          'flex size-[22px] shrink-0 items-center justify-center rounded-[7px] border-2 transition-colors',
          checked ? 'border-primary bg-primary text-white' : 'border-line bg-transparent text-transparent',
        )}
      >
        <Check size={15} strokeWidth={3} />
      </motion.span>
      {showLabel ? <span className={cn(checked && 'text-ink-2 line-through')}>{label}</span> : null}
    </button>
  )
}
