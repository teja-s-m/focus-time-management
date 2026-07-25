import { ChevronDown, Lock, Search } from 'lucide-react'
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { useFocusStore } from '../../store/FocusStore'
import type { Priority, Task } from '../../types'
import { BottomSheet } from '../BottomSheet'
import { Button } from '../Button'
import { Chip } from '../Chip'
import { cn } from '../utils'

interface AddToCalendarSheetProps {
  open: boolean
  onClose: () => void
  defaultDate: string
  linkedTask?: Task
  onScheduled?: (date: string) => void
}

type ScheduleMode = 'new' | 'existing'

const priorityLabels: Record<Priority, string> = {
  high: 'High',
  moderate: 'Mod',
  low: 'Low',
}

export function AddToCalendarSheet({ open, onClose, defaultDate, linkedTask, onScheduled }: AddToCalendarSheetProps) {
  const { workspaces, addCalendarEvent } = useFocusStore()
  const [mode, setMode] = useState<ScheduleMode>('new')
  const [title, setTitle] = useState('')
  const [selectedTaskId, setSelectedTaskId] = useState('')
  const [pickerOpen, setPickerOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [date, setDate] = useState(defaultDate)
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [notes, setNotes] = useState('')

  const incompleteTasks = useMemo(
    () => workspaces.flatMap((workspace) =>
      workspace.folders.flatMap((folder) =>
        folder.tasks
          .filter((task) => !task.done)
          .map((task) => ({ task, context: `${workspace.title} / ${folder.title}` })),
      ),
    ),
    [workspaces],
  )

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase()
    if (!query) return incompleteTasks
    return incompleteTasks.filter(({ task, context }) =>
      `${task.title} ${task.goalTag ?? ''} ${context}`.toLocaleLowerCase().includes(query),
    )
  }, [incompleteTasks, searchQuery])

  const selectedTask = linkedTask?.id === selectedTaskId
    ? linkedTask
    : incompleteTasks.find(({ task }) => task.id === selectedTaskId)?.task

  useEffect(() => {
    if (!open) return
    setMode(linkedTask ? 'existing' : 'new')
    setTitle('')
    setSelectedTaskId(linkedTask?.id ?? '')
    setPickerOpen(false)
    setSearchQuery('')
    setDate(defaultDate)
    setStartTime('')
    setEndTime('')
    setNotes('')
  }, [defaultDate, linkedTask?.id, open])

  const selectMode = (nextMode: ScheduleMode) => {
    setMode(nextMode)
    setPickerOpen(false)
    setSearchQuery('')
    if (nextMode === 'existing' && linkedTask) setSelectedTaskId(linkedTask.id)
  }

  const schedule = (event: FormEvent) => {
    event.preventDefault()
    const eventTitle = mode === 'new' ? title : selectedTask?.title ?? ''
    if (!eventTitle.trim() || !date) return

    addCalendarEvent({
      title: eventTitle,
      date,
      startTime: startTime || undefined,
      endTime: endTime || undefined,
      notes,
      linkedTaskId: mode === 'existing' ? selectedTask?.id : undefined,
    })
    onScheduled?.(date)
    onClose()
  }

  const validSubject = mode === 'new' ? Boolean(title.trim()) : Boolean(selectedTask)

  return (
    <BottomSheet open={open} onClose={onClose} title="Add to Calendar">
      <form onSubmit={schedule}>
        <div className="grid grid-cols-2 gap-1 rounded-button bg-sunken p-1" role="radiogroup" aria-label="Schedule type">
          <button
            type="button"
            role="radio"
            aria-checked={mode === 'new'}
            onClick={() => selectMode('new')}
            className={cn('min-h-11 rounded-input px-3 text-body font-semibold transition-colors', mode === 'new' ? 'bg-primary text-white' : 'text-ink-2')}
          >
            New event
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={mode === 'existing'}
            onClick={() => selectMode('existing')}
            className={cn('min-h-11 rounded-input px-3 text-body font-semibold transition-colors', mode === 'existing' ? 'bg-primary text-white' : 'text-ink-2')}
          >
            Existing task
          </button>
        </div>

        {mode === 'new' ? (
          <div className="mt-4">
            <label htmlFor="calendar-event-title" className="text-caption font-semibold text-ink-2">Event title</label>
            <input
              id="calendar-event-title"
              autoFocus
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Event title"
              autoComplete="off"
              className="mt-2 h-12 w-full rounded-input border border-transparent bg-sunken px-4 text-body text-ink placeholder:text-ink-3 focus:border-primary focus:outline-none"
            />
          </div>
        ) : (
          <div className="relative mt-4">
            <span className="text-caption font-semibold text-ink-2">Task</span>
            <button
              type="button"
              disabled={Boolean(linkedTask)}
              onClick={() => setPickerOpen((current) => !current)}
              aria-label={selectedTask ? `Selected task ${selectedTask.title}` : 'Choose an existing task'}
              aria-haspopup="listbox"
              aria-expanded={pickerOpen}
              className="mt-2 flex min-h-12 w-full items-center justify-between gap-3 rounded-input bg-sunken px-4 text-left text-body text-ink disabled:cursor-default"
            >
              <span className={selectedTask ? 'truncate' : 'truncate text-ink-3'}>{selectedTask?.title ?? 'Choose a task…'}</span>
              {linkedTask ? <Lock size={17} className="shrink-0 text-ink-3" aria-hidden="true" /> : <ChevronDown size={18} className="shrink-0 text-ink-3" aria-hidden="true" />}
            </button>

            {pickerOpen && !linkedTask ? (
              <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-card border border-line bg-surface shadow-md" aria-label="Incomplete tasks">
                <div className="relative border-b border-line p-2">
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-ink-3" size={17} aria-hidden="true" />
                  <input
                    type="search"
                    autoFocus
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    onKeyDown={(event) => { if (event.key === 'Enter') event.preventDefault() }}
                    placeholder="Search tasks"
                    aria-label="Search tasks"
                    className="h-11 w-full rounded-input bg-sunken pl-10 pr-3 text-body text-ink placeholder:text-ink-3 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="max-h-64 overflow-y-auto p-1">
                  {filteredTasks.length ? filteredTasks.map(({ task, context }) => (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => {
                        setSelectedTaskId(task.id)
                        setPickerOpen(false)
                        setSearchQuery('')
                      }}
                      aria-label={`Select ${task.title}, ${priorityLabels[task.priority]}, ${task.goalTag ?? 'no hashtag'}`}
                      className="min-h-[76px] w-full rounded-input px-3 py-2 text-left hover:bg-sunken"
                    >
                      <span className="block truncate text-body text-ink">{task.title}</span>
                      <span className="mt-0.5 block truncate text-caption text-ink-3">{context}</span>
                      <span className="mt-2 flex items-center gap-2">
                        <Chip variant={task.priority}>{priorityLabels[task.priority]}</Chip>
                        <Chip variant="filter">{task.goalTag ?? '#task'}</Chip>
                      </span>
                    </button>
                  )) : <p className="px-3 py-5 text-center text-body text-ink-3">No incomplete tasks</p>}
                </div>
              </div>
            ) : null}
          </div>
        )}

        <label htmlFor="calendar-event-date" className="mt-4 block text-caption font-semibold text-ink-2">Select date</label>
        <input
          id="calendar-event-date"
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          className="mt-2 h-12 w-full rounded-input border border-transparent bg-sunken px-4 text-body text-ink focus:border-primary focus:outline-none"
        />

        <div className="mt-4 grid grid-cols-2 gap-3">
          <label className="text-caption font-semibold text-ink-2">
            Start time
            <input
              type="time"
              value={startTime}
              onChange={(event) => setStartTime(event.target.value)}
              className="mt-2 h-12 w-full rounded-input border border-transparent bg-sunken px-3 text-body text-ink focus:border-primary focus:outline-none"
            />
          </label>
          <label className="text-caption font-semibold text-ink-2">
            End time
            <input
              type="time"
              value={endTime}
              onChange={(event) => setEndTime(event.target.value)}
              className="mt-2 h-12 w-full rounded-input border border-transparent bg-sunken px-3 text-body text-ink focus:border-primary focus:outline-none"
            />
          </label>
        </div>

        <label htmlFor="calendar-event-notes" className="sr-only">Notes optional</label>
        <textarea
          id="calendar-event-notes"
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="Notes (optional)"
          rows={3}
          className="mt-4 min-h-20 w-full resize-none rounded-input border border-transparent bg-sunken px-4 py-3 text-body text-ink placeholder:text-ink-3 focus:border-primary focus:outline-none"
        />

        <div className="mt-6 grid grid-cols-2 gap-3">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={!date || !validSubject}>Schedule</Button>
        </div>
      </form>
    </BottomSheet>
  )
}
