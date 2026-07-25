import { cn } from './utils'

interface AvatarProps {
  name: string
  src?: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizes = { sm: 'size-9 text-caption', md: 'size-11 text-body', lg: 'size-14 text-title' }

export function Avatar({ name, src, size = 'md', className }: AvatarProps) {
  const initials = name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()

  if (src) return <img className={cn('rounded-full object-cover', sizes[size], className)} src={src} alt={`${name}'s avatar`} />

  return (
    <span className={cn('inline-flex items-center justify-center rounded-full bg-primary-tint font-semibold text-primary', sizes[size], className)} aria-label={`${name}'s avatar`}>
      {initials}
    </span>
  )
}
