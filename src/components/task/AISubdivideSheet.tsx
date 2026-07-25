import { Check, Sparkles } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useFocusStore } from '../../store/FocusStore'
import type { Task } from '../../types'
import { BottomSheet } from '../BottomSheet'
import { Button } from '../Button'
import { cn } from '../utils'

interface AISubdivideSheetProps {
  open: boolean
  onClose: () => void
  parentTask?: Task
}

const suggestions = [
  { id: 'skim-chapter-3', title: 'Skim chapter 3 intro & headings', durationMinutes: 15 },
  { id: 'read-chapter-3', title: 'Read ch 3 fully + highlight key concepts', durationMinutes: 30 },
  { id: 'skim-chapter-4', title: 'Skim chapter 4 intro & headings', durationMinutes: 10 },
  { id: 'read-chapter-4', title: 'Read ch 4 fully + take notes', durationMinutes: 35 },
  { id: 'review-chapters', title: 'Review both chapters + make flashcards', durationMinutes: 20 },
]

export function AISubdivideSheet({ open, onClose, parentTask }: AISubdivideSheetProps) {
  const { addSubtasks } = useFocusStore()
  const [selectedIds, setSelectedIds] = useState<string[]>(suggestions.map((item) => item.id))

  useEffect(() => {
    if (open) setSelectedIds(suggestions.map((item) => item.id))
  }, [open, parentTask?.id])

  const selectedSuggestions = useMemo(
    () => suggestions.filter((suggestion) => selectedIds.includes(suggestion.id)),
    [selectedIds],
  )

  const toggleSuggestion = (suggestionId: string) => {
    setSelectedIds((current) => current.includes(suggestionId) ? current.filter((id) => id !== suggestionId) : [...current, suggestionId])
  }

  const addAll = () => {
    if (!parentTask || !selectedSuggestions.length) return
    addSubtasks(
      parentTask.id,
      selectedSuggestions.map(({ title, durationMinutes }) => ({ title, durationMinutes })),
    )
    onClose()
  }

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="AI Subdivided Tasks"
      titleIcon={<Sparkles size={18} strokeWidth={2.2} />}
      subtitle={parentTask?.title}
    >
      <ul className="divide-y divide-line overflow-hidden rounded-card bg-sunken">
        {suggestions.map((suggestion) => {
          const selected = selectedIds.includes(suggestion.id)
          return (
            <li key={suggestion.id} className="flex min-h-[60px] items-center gap-1 px-2 py-1">
              <button
                type="button"
                role="checkbox"
                aria-checked={selected}
                aria-label={`${selected ? 'Exclude' : 'Include'} ${suggestion.title}`}
                onClick={() => toggleSuggestion(suggestion.id)}
                className="flex size-11 shrink-0 items-center justify-center rounded-full"
              >
                <span className={cn('flex size-[22px] items-center justify-center rounded-full border-2', selected ? 'border-primary bg-primary text-white' : 'border-line bg-surface text-transparent')}>
                  <Check size={14} strokeWidth={3} aria-hidden="true" />
                </span>
              </button>
              <span className="min-w-0 flex-1 text-[15px] font-medium leading-5 text-ink">{suggestion.title}</span>
              <span className="tabular-nums shrink-0 pl-2 text-caption text-ink-3">{suggestion.durationMinutes} min</span>
            </li>
          )
        })}
      </ul>

      <div className="mt-6 grid grid-cols-[0.8fr_1.2fr] gap-3">
        <Button variant="secondary" onClick={onClose}>Dismiss</Button>
        <Button onClick={addAll} disabled={!parentTask || !selectedSuggestions.length}>Add All Sub-tasks</Button>
      </div>
    </BottomSheet>
  )
}
