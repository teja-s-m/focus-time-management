import type { LucideIcon } from 'lucide-react'

interface PlaceholderScreenProps {
  title: string
  description: string
  icon: LucideIcon
  dark?: boolean
}

export function PlaceholderScreen({ title, description, icon: Icon, dark = false }: PlaceholderScreenProps) {
  return (
    <section aria-labelledby="screen-title" className="min-h-full pt-2">
      <div className={dark ? 'flex size-10 items-center justify-center rounded-[10px] bg-sunken text-primary' : 'flex size-10 items-center justify-center rounded-[10px] bg-primary-tint text-primary'}>
        <Icon size={21} aria-hidden="true" />
      </div>
      <h1 id="screen-title" className="mt-4 text-title text-ink">{title}</h1>
      <p className="mt-2 max-w-[32ch] text-body text-ink-2">{description}</p>
    </section>
  )
}
