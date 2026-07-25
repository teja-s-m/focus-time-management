import { useEffect, useState, type FormEvent } from 'react'
import { useFocusStore } from '../../store/FocusStore'
import { BottomSheet } from '../BottomSheet'
import { Button } from '../Button'
import { cn } from '../utils'

interface NewGoalSheetProps {
  open: boolean
  onClose: () => void
}

const emojis = ['🎓', '💪', '💼', '📚', '🎯', '🍎']

export function NewGoalSheet({ open, onClose }: NewGoalSheetProps) {
  const { addGoal } = useFocusStore()
  const [title, setTitle] = useState('')
  const [emoji, setEmoji] = useState('🎓')
  const [hashtag, setHashtag] = useState('#mygoal')

  useEffect(() => {
    if (!open) return
    setTitle('')
    setEmoji('🎓')
    setHashtag('#mygoal')
  }, [open])

  const createGoal = (event: FormEvent) => {
    event.preventDefault()
    if (!title.trim() || !hashtag.replace(/^#+/, '').trim()) return
    addGoal({ title, hashtag, emoji })
    onClose()
  }

  return (
    <BottomSheet open={open} onClose={onClose} title="New Goal">
      <form onSubmit={createGoal}>
        <label htmlFor="goal-title" className="sr-only">Goal title</label>
        <input
          id="goal-title"
          autoFocus
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Goal title…"
          autoComplete="off"
          className="h-12 w-full rounded-input border border-transparent bg-sunken px-4 text-body text-ink placeholder:text-ink-3 focus:border-primary focus:outline-none"
        />

        <fieldset className="mt-5">
          <legend className="text-caption font-semibold text-ink-2">Emoji</legend>
          <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Goal emoji">
            {emojis.map((option) => {
              const selected = emoji === option
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  aria-label={`Use ${option} emoji`}
                  onClick={() => setEmoji(option)}
                  className={cn(
                    'flex size-11 items-center justify-center rounded-input bg-sunken text-[22px]',
                    selected && 'ring-2 ring-primary ring-offset-2 ring-offset-surface',
                  )}
                >
                  {option}
                </button>
              )
            })}
          </div>
        </fieldset>

        <label htmlFor="goal-hashtag" className="mt-5 block text-caption font-semibold text-ink-2">Hashtag</label>
        <input
          id="goal-hashtag"
          value={hashtag}
          onChange={(event) => setHashtag(event.target.value)}
          placeholder="#hashtag"
          autoComplete="off"
          className="mt-2 h-12 w-full rounded-input border border-transparent bg-sunken px-4 text-body text-ink placeholder:text-ink-3 focus:border-primary focus:outline-none"
        />

        <div className="mt-6 grid grid-cols-2 gap-3">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={!title.trim() || !hashtag.replace(/^#+/, '').trim()}>Create Goal</Button>
        </div>
      </form>
    </BottomSheet>
  )
}
