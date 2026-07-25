import { ChevronLeft, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'

interface ScreenHeaderProps {
  title: string
  backTo?: string
  backLabel?: string
  onAdd: () => void
  addLabel: string
}

export function ScreenHeader({ title, backTo, backLabel = 'Go back', onAdd, addLabel }: ScreenHeaderProps) {
  return (
    <header className="flex min-h-11 items-center gap-2">
      {backTo ? (
        <Link to={backTo} aria-label={backLabel} className="flex size-11 shrink-0 items-center justify-center rounded-full text-ink hover:bg-sunken">
          <ChevronLeft size={24} strokeWidth={2.25} aria-hidden="true" />
        </Link>
      ) : null}
      <h1 className="min-w-0 flex-1 truncate text-title text-ink">{title}</h1>
      <button
        type="button"
        onClick={onAdd}
        aria-label={addLabel}
        className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-sm transition-colors hover:bg-primary-press active:bg-primary-press"
      >
        <Plus size={22} strokeWidth={2.5} aria-hidden="true" />
      </button>
    </header>
  )
}
