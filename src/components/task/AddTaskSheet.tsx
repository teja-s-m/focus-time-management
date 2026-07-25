import { ChevronDown } from 'lucide-react'
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { useFocusStore } from '../../store/FocusStore'
import type { Priority } from '../../types'
import { BottomSheet } from '../BottomSheet'
import { Button } from '../Button'
import { cn } from '../utils'

interface AddTaskSheetProps {
  open: boolean
  onClose: () => void
  defaultFolderId?: string
}

const priorities: Array<{ value: Priority; label: string; className: string; ringClassName: string }> = [
  { value: 'low', label: 'Low', className: 'bg-priority-low-bg text-priority-low-fg', ringClassName: 'ring-priority-low-fg' },
  { value: 'moderate', label: 'Mod', className: 'bg-priority-mod-bg text-priority-mod-fg', ringClassName: 'ring-priority-mod-fg' },
  { value: 'high', label: 'High', className: 'bg-priority-high-bg text-priority-high-fg', ringClassName: 'ring-priority-high-fg' },
]

export function AddTaskSheet({ open, onClose, defaultFolderId }: AddTaskSheetProps) {
  const { workspaces, preferences, addTask } = useFocusStore()
  const folders = useMemo(
    () => workspaces.flatMap((workspace) => workspace.folders.map((folder) => ({ ...folder, workspaceTitle: workspace.title }))),
    [workspaces],
  )
  const [title, setTitle] = useState('')
  const [folderId, setFolderId] = useState('')
  const [priority, setPriority] = useState<Priority>('moderate')
  const [goalTag, setGoalTag] = useState('#acethissemester')

  useEffect(() => {
    if (!open) return
    const preferredFolder = folders.find((folder) => folder.id === defaultFolderId)?.id ?? folders[0]?.id ?? ''
    setTitle('')
    setFolderId(preferredFolder)
    setPriority(preferences.defaultPriority)
    setGoalTag('#acethissemester')
  }, [defaultFolderId, folders, open, preferences.defaultPriority])

  const saveTask = (event: FormEvent) => {
    event.preventDefault()
    if (!title.trim() || !folderId) return
    addTask({ folderId, title, priority, goalTag })
    onClose()
  }

  return (
    <BottomSheet open={open} onClose={onClose} title="Add Task">
      <form onSubmit={saveTask}>
        <label htmlFor="new-task-name" className="sr-only">Task name</label>
        <input
          id="new-task-name"
          autoFocus
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Task name"
          autoComplete="off"
          className="h-12 w-full rounded-input border border-transparent bg-sunken px-4 text-body text-ink placeholder:text-ink-3 focus:border-primary focus:outline-none"
        />

        <div className="relative mt-3">
          <label htmlFor="task-folder" className="sr-only">Add to folder</label>
          <select
            id="task-folder"
            value={folderId}
            onChange={(event) => setFolderId(event.target.value)}
            className="h-12 w-full appearance-none rounded-input border border-transparent bg-sunken px-4 pr-11 text-body text-ink focus:border-primary focus:outline-none"
          >
            {!folderId ? <option value="">Add to folder…</option> : null}
            {workspaces.map((workspace) => (
              <optgroup key={workspace.id} label={workspace.title}>
                {workspace.folders.map((folder) => <option key={folder.id} value={folder.id}>{folder.title}</option>)}
              </optgroup>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-3" size={18} aria-hidden="true" />
        </div>

        <fieldset className="mt-5">
          <legend className="text-caption font-semibold text-ink-2">Priority</legend>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {priorities.map((item) => {
              const selected = priority === item.value
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setPriority(item.value)}
                  aria-pressed={selected}
                  className={cn(
                    'min-h-11 rounded-chip px-4 text-chip transition-shadow',
                    item.className,
                    selected && `ring-2 ring-offset-2 ring-offset-surface ${item.ringClassName}`,
                  )}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </fieldset>

        <label htmlFor="task-goal-tag" className="mt-5 block text-caption font-semibold text-ink-2">Goal hashtag</label>
        <input
          id="task-goal-tag"
          value={goalTag}
          onChange={(event) => setGoalTag(event.target.value)}
          className="mt-2 h-12 w-full rounded-input border border-transparent bg-sunken px-4 text-body text-ink focus:border-primary focus:outline-none"
        />

        <div className="mt-6 grid grid-cols-2 gap-3">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={!title.trim() || !folderId}>Save Task</Button>
        </div>
      </form>
    </BottomSheet>
  )
}
