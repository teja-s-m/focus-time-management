import type { ButtonHTMLAttributes } from 'react'
import { cn } from './utils'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  fullWidth?: boolean
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white hover:bg-primary-press active:bg-primary-press',
  secondary: 'border-[1.5px] border-primary bg-surface text-primary hover:bg-primary-tint',
  ghost: 'bg-transparent text-ink-2 hover:bg-sunken',
}

export function Button({ variant = 'primary', fullWidth = false, className, type = 'button', disabled, ...props }: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        'inline-flex h-12 min-w-11 items-center justify-center gap-2 rounded-button px-5 text-body font-semibold transition-colors duration-150',
        'focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary',
        'disabled:cursor-not-allowed disabled:border-transparent disabled:bg-sunken disabled:text-ink-3',
        variantClasses[variant],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    />
  )
}
